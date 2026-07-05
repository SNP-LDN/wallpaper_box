const { app, BrowserWindow, dialog, ipcMain, shell } = require('electron');
const { autoUpdater } = require('electron-updater');
const fs = require('node:fs/promises');
const path = require('node:path');

const PREVIEW_NAMES = new Set(['preview.jpg', 'preview.jpeg', 'preview.png', 'preview.gif']);
const DOWNLOAD_LINKS = {
  github: 'https://github.com/SNP-LDN/wallpaper_box/releases',
  baidu: 'https://pan.baidu.com/s/5_e1z8bEEHWcTm48az00-PA',
  quark: 'https://pan.quark.cn/s/1c8894a8bc1a'
};
const FALLBACK_UPDATE_URL = 'https://gitee.com/SNP-LDN/wallpaper_box/raw/master/latest.json';
const STEAM_WORKSHOP_URL = 'https://steamcommunity.com/sharedfiles/filedetails/?id=';
const STEAM_CHECK_DELAY_MS = 10000;
const STEAM_CHECK_MIN_DELAY_MS = 10000;
const STEAM_CHECK_MAX_DELAY_MS = 120000;
let mainWindow = null;
let manualUpdateCheck = false;
let updateReadyToInstall = false;
const canceledSteamChecks = new Set();
const steamContentWindows = new Map();

function isPortableBuild() {
  return Boolean(process.env.PORTABLE_EXECUTABLE_DIR);
}

function settingsPath() {
  return path.join(app.getPath('userData'), 'settings.json');
}

async function getSettings() {
  try {
    return JSON.parse(await fs.readFile(settingsPath(), 'utf8'));
  } catch {
    return {};
  }
}

async function saveSettings(settings) {
  await fs.writeFile(settingsPath(), JSON.stringify(settings, null, 2), 'utf8');
}

function getLibraryData(settings, rootPath) {
  return {
    favorites: settings.favoritesByRoot?.[rootPath] || {},
    collections: getGlobalCollections(settings)
  };
}

function normalizeLibraryRoots(settings) {
  const roots = Array.isArray(settings.libraryRoots) ? settings.libraryRoots : [];
  if (settings.libraryRoot) roots.unshift(settings.libraryRoot);
  return compactLibraryRoots(roots);
}

function canonicalPath(targetPath) {
  const resolved = path.resolve(String(targetPath || ''));
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
}

function compactLibraryRoots(paths) {
  const unique = [];
  const seen = new Set();
  (Array.isArray(paths) ? paths : [paths]).forEach((root) => {
    const cleanRoot = String(root || '').trim();
    if (!cleanRoot) return;
    const key = canonicalPath(cleanRoot);
    if (seen.has(key)) return;
    seen.add(key);
    unique.push(cleanRoot);
  });
  return unique.filter((candidate, index) => !unique.some((other, otherIndex) => (
    otherIndex !== index && isSameOrInside(other, candidate)
  )));
}

function wallpaperKey(rootPath, folderName) {
  return `${rootPath}::${folderName}`;
}

function steamStatusKey(rootPath, folderName) {
  return wallpaperKey(rootPath, folderName);
}

function normalizeSteamStatusCache(settings) {
  return settings.steamStatusByWallpaper || {};
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sleepSteamCheck(ms, checkId) {
  const step = 250;
  let elapsed = 0;
  while (elapsed < ms) {
    if (checkId && canceledSteamChecks.has(checkId)) return false;
    await sleep(Math.min(step, ms - elapsed));
    elapsed += step;
  }
  return true;
}

function getWorkshopIdFromFolder(folderPath) {
  const folderName = path.basename(folderPath || '');
  return /^\d+$/.test(folderName) ? folderName : null;
}

function classifySteamWorkshopPage(html) {
  const content = String(html || '').toLowerCase();
  if (
    content.includes('contentcheck_desc_ctn') ||
    content.includes('contentcheck_btns_ctn') ||
    content.includes('onclick="proceed();"') ||
    content.includes('view item</span>')
  ) {
    return 'content-check';
  }
  if (content.includes('you must be logged in to view this item')) {
    return 'login-required';
  }
  if (content.includes('too many requests') || content.includes('you\'ve made too many requests recently')) {
    return 'rate-limited';
  }
  if (
    (content.includes('id="message"') && content.includes('sorry!') && content.includes('problem accessing')) ||
    content.includes('there was a problem accessing the item') ||
    content.includes('problem accessing the item') ||
    content.includes('an error was encountered while processing your request') ||
    content.includes('this item is either marked as hidden') ||
    content.includes('the item is either marked as hidden')
  ) {
    return 'unavailable';
  }
  if (
    content.includes('subscribeitembtn') ||
    content.includes('workshopitemtitle') ||
    content.includes('workshop item')
  ) {
    return 'available';
  }
  return 'unknown';
}

function decodeHtmlEntities(value) {
  return String(value || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_match, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_match, code) => String.fromCharCode(parseInt(code, 16)));
}

function extractWorkshopTitle(html) {
  const content = String(html || '');
  const match = content.match(/<div[^>]*class=["'][^"']*\bworkshopItemTitle\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)
    || content.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)
    || content.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!match) return null;
  const title = decodeHtmlEntities(match[1].replace(/<[^>]*>/g, '')).replace(/\s*-\s*Steam Workshop\s*$/i, '').trim();
  return title || null;
}

function isInvalidSteamTitle(title) {
  const value = String(title || '').trim().toLowerCase();
  return !value
    || value === 'steam community :: error'
    || value === 'steam community'
    || value === 'error'
    || value.includes('there was a problem accessing')
    || value.includes('an error was encountered');
}

function waitForWebContentsLoad(webContents, timeoutMs = 10000) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      cleanup();
      resolve(false);
    }, timeoutMs);
    const cleanup = () => {
      clearTimeout(timer);
      webContents.removeListener('did-finish-load', onFinish);
      webContents.removeListener('did-fail-load', onFail);
    };
    const onFinish = () => {
      cleanup();
      resolve(true);
    };
    const onFail = () => {
      cleanup();
      resolve(false);
    };
    webContents.once('did-finish-load', onFinish);
    webContents.once('did-fail-load', onFail);
  });
}

function withTimeout(promise, timeoutMs, message) {
  let timer;
  const timeout = new Promise((_resolve, reject) => {
    timer = setTimeout(() => reject(new Error(message)), timeoutMs);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function readSteamPageAfterContentCheck(url, checkId) {
  const window = new BrowserWindow({
    show: false,
    width: 980,
    height: 720,
    webPreferences: {
      contextIsolation: true,
      sandbox: true
    }
  });
  if (checkId) steamContentWindows.set(checkId, window);
  try {
    await withTimeout(window.loadURL(url), 12000, '内容确认页面加载超时');
    if (checkId && canceledSteamChecks.has(checkId)) throw new Error('检测已取消');
    const clicked = await withTimeout(window.webContents.executeJavaScript(`
      (() => {
        const buttons = [...document.querySelectorAll('button')];
        const viewButton = buttons.find((button) => /view item/i.test(button.innerText || ''))
          || document.querySelector('button[onclick*="Proceed"]');
        if (!viewButton) return false;
        viewButton.click();
        return true;
      })()
    `), 5000, '无法点击内容确认按钮');
    if (checkId && canceledSteamChecks.has(checkId)) throw new Error('检测已取消');
    if (clicked) {
      await Promise.race([waitForWebContentsLoad(window.webContents, 8000), sleep(2500)]);
    }
    if (checkId && canceledSteamChecks.has(checkId)) throw new Error('检测已取消');
    return await withTimeout(window.webContents.executeJavaScript('document.documentElement.outerHTML'), 5000, '读取确认后页面超时');
  } finally {
    if (checkId && steamContentWindows.get(checkId) === window) steamContentWindows.delete(checkId);
    if (!window.isDestroyed()) window.destroy();
  }
}

async function checkSteamWorkshopItem(itemId, { autoContentCheck = false, checkId = null } = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  const url = `${STEAM_WORKSHOP_URL}${itemId}`;
  const fetchUrl = `${url}&l=english`;
  try {
    const response = await fetch(fetchUrl, {
      signal: controller.signal,
      headers: {
        'Accept-Language': 'en-US,en;q=0.9',
        'User-Agent': `WallpaperBox/${app.getVersion()} (+local availability check)`
      }
    });
    const html = await response.text();
    const pageStatus = classifySteamWorkshopPage(html);
    const extractedTitle = extractWorkshopTitle(html);
    const officialTitle = isInvalidSteamTitle(extractedTitle) ? null : extractedTitle;
    const base = { itemId, url, officialTitle };
    if (response.status === 429 || pageStatus === 'rate-limited') {
      return { ...base, status: 'rate-limited', message: 'Steam 提示请求过快，请稍后再试。' };
    }
    if (!response.ok && pageStatus !== 'unavailable') {
      return { ...base, status: 'error', message: `Steam returned HTTP ${response.status}` };
    }
    if (pageStatus === 'content-check') {
      if (autoContentCheck) {
        try {
          const confirmedHtml = await readSteamPageAfterContentCheck(fetchUrl, checkId);
          const confirmedStatus = classifySteamWorkshopPage(confirmedHtml);
          const extractedConfirmedTitle = extractWorkshopTitle(confirmedHtml);
          const confirmedTitle = isInvalidSteamTitle(extractedConfirmedTitle) ? null : extractedConfirmedTitle;
          if (confirmedStatus === 'available' || confirmedTitle) {
            return { ...base, status: 'available', officialTitle: confirmedTitle || officialTitle, message: '已自动确认 Steam 内容提示，页面可访问。' };
          }
          if (confirmedStatus === 'unavailable') {
            return { ...base, status: 'unavailable', officialTitle: confirmedTitle || officialTitle, message: '自动确认内容提示后，Steam 仍显示疑似下架或不可访问。' };
          }
        } catch (error) {
          return { ...base, status: 'content-check', message: `自动确认 Steam 内容提示失败：${error.message}` };
        }
        return { ...base, status: 'content-check', message: '已尝试自动确认 Steam 内容提示，但确认后仍未读取到作品页面。' };
      }
      return { ...base, status: 'content-check', message: 'Steam 要求先点击“View Item”确认年龄或内容偏好；可在设置里开启自动确认。' };
    }
    if (pageStatus === 'available') {
      return { ...base, status: 'available', message: 'Steam 页面可访问。' };
    }
    if (pageStatus === 'unavailable') {
      return { ...base, status: 'unavailable', message: '疑似已下架或不可访问。' };
    }
    if (pageStatus === 'login-required') {
      return { ...base, status: 'login-required', message: '需要登录 Steam 后才能查看。' };
    }
    return { ...base, status: 'unknown', message: 'Steam 返回了页面，但软件没有识别到作品标题或已知错误提示；可能是登录、验证、地区限制或临时页面。' };
  } catch (error) {
    const aborted = error?.name === 'AbortError';
    return { itemId, url, status: 'error', message: aborted ? 'Request timed out.' : error.message };
  } finally {
    clearTimeout(timeout);
  }
}

function getGlobalCollections(settings) {
  if (Array.isArray(settings.collections)) return settings.collections;
  const legacyCollectionsByRoot = settings.collectionsByRoot || {};
  const merged = [];
  Object.entries(legacyCollectionsByRoot).forEach(([rootPath, collections]) => {
    (collections || []).forEach((collection) => {
      const existing = merged.find((item) => item.name === collection.name);
      const wallpaperIds = (collection.wallpaperIds || []).map((id) => id.includes('::') ? id : wallpaperKey(rootPath, id));
      if (existing) {
        existing.wallpaperIds = [...new Set([...(existing.wallpaperIds || []), ...wallpaperIds])];
        existing.blurPreviews = existing.blurPreviews || Boolean(collection.blurPreviews);
      } else {
        merged.push({
          id: collection.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: collection.name,
          wallpaperIds,
          blurPreviews: Boolean(collection.blurPreviews)
        });
      }
    });
  });
  return merged;
}

async function updateLibraryData(rootPath, updater) {
  const settings = await getSettings();
  const data = getLibraryData(settings, rootPath);
  updater(data);
  settings.favoritesByRoot = { ...(settings.favoritesByRoot || {}), [rootPath]: data.favorites };
  await saveSettings(settings);
  return data;
}

async function updateCollections(updater) {
  const settings = await getSettings();
  const collections = getGlobalCollections(settings);
  updater(collections);
  settings.collections = collections;
  await saveSettings(settings);
  return { collections };
}

async function getFolderSize(folderPath) {
  let total = 0;
  const entries = await fs.readdir(folderPath, { withFileTypes: true });
  for (const entry of entries) {
    const entryPath = path.join(folderPath, entry.name);
    if (entry.isFile()) {
      total += (await fs.stat(entryPath)).size;
    } else if (entry.isDirectory()) {
      total += await getFolderSize(entryPath);
    }
  }
  return total;
}

async function scanLibrary(rootPath) {
  const settings = await getSettings();
  const displayNames = settings.displayNamesByRoot?.[rootPath] || {};
  const { favorites, collections } = getLibraryData(settings, rootPath);
  const entries = await fs.readdir(rootPath, { withFileTypes: true });
  const folders = entries.filter((entry) => entry.isDirectory());
  const wallpapers = await Promise.all(folders.map(async (folder) => {
    const folderPath = path.join(rootPath, folder.name);
    let children;
    try {
      children = await fs.readdir(folderPath, { withFileTypes: true });
    } catch {
      return null;
    }
    const preview = children.find((child) => child.isFile() && PREVIEW_NAMES.has(child.name.toLowerCase()));
    if (!preview) return null;
    const previewPath = path.join(folderPath, preview.name);
    const stat = await fs.stat(folderPath);
    return {
      id: wallpaperKey(rootPath, folder.name),
      name: displayNames[folder.name] || folder.name,
      originalName: folder.name,
      rootPath,
      rootName: path.basename(rootPath) || rootPath,
      favorite: Boolean(favorites[folder.name]),
      collectionIds: collections.filter((collection) => collection.wallpaperIds.includes(wallpaperKey(rootPath, folder.name))).map((collection) => collection.id),
      folderPath,
      previewPath,
      previewType: path.extname(preview.name).toLowerCase(),
      modifiedAt: stat.mtimeMs,
      size: await getFolderSize(folderPath)
    };
  }));
  return wallpapers.filter(Boolean);
}

async function scanLibraries(rootPaths) {
  const roots = Array.isArray(rootPaths) ? rootPaths.filter(Boolean) : [rootPaths].filter(Boolean);
  const groups = await Promise.all(roots.map(async (rootPath) => {
    try {
      return await scanLibrary(rootPath);
    } catch {
      return [];
    }
  }));
  return groups.flat();
}

function isInsideRoot(rootPath, targetPath) {
  const relative = path.relative(rootPath, targetPath);
  return relative && !relative.startsWith('..') && !path.isAbsolute(relative);
}

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function getUniqueDestination(destinationRoot, folderName) {
  const parsed = path.parse(folderName);
  let destinationPath = path.join(destinationRoot, folderName);
  let index = 2;
  while (await pathExists(destinationPath)) {
    destinationPath = path.join(destinationRoot, `${parsed.name} (${index})${parsed.ext}`);
    index += 1;
  }
  return destinationPath;
}

function isSameOrInside(parentPath, targetPath) {
  const relative = path.relative(parentPath, targetPath);
  return !relative || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

async function moveFolder(sourcePath, destinationPath) {
  try {
    await fs.rename(sourcePath, destinationPath);
  } catch (error) {
    if (error.code !== 'EXDEV') throw error;
    await fs.cp(sourcePath, destinationPath, { recursive: true, errorOnExist: true });
    await fs.rm(sourcePath, { recursive: true, force: true, maxRetries: 2 });
  }
}

function createWindow() {
  const window = new BrowserWindow({
    title: 'Wallpaper Box',
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    width: 1240,
    height: 820,
    minWidth: 850,
    minHeight: 600,
    backgroundColor: '#101114',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  window.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
  window.loadFile('renderer/index.html');
  mainWindow = window;
  return window;
}

function sendUpdateStatus(status) {
  mainWindow?.webContents.send('update:status', status);
}

function isMissingUpdateMetadataError(error) {
  const message = String(error?.message || error || '');
  return message.includes('latest.yml') && message.includes('404');
}

function compareVersions(a, b) {
  const left = String(a || '').replace(/^v/i, '').split('.').map((part) => Number(part) || 0);
  const right = String(b || '').replace(/^v/i, '').split('.').map((part) => Number(part) || 0);
  const length = Math.max(left.length, right.length);
  for (let index = 0; index < length; index += 1) {
    if ((left[index] || 0) > (right[index] || 0)) return 1;
    if ((left[index] || 0) < (right[index] || 0)) return -1;
  }
  return 0;
}

async function showDownloadLinksDialog({ title, message, detail, type = 'info' }) {
  const result = await dialog.showMessageBox(mainWindow, {
    type,
    title,
    message,
    detail,
    buttons: ['GitHub', '百度网盘', '夸克网盘', '关闭'],
    defaultId: 0,
    cancelId: 3
  });
  if (result.response === 0) shell.openExternal(DOWNLOAD_LINKS.github);
  else if (result.response === 1) shell.openExternal(DOWNLOAD_LINKS.baidu);
  else if (result.response === 2) shell.openExternal(DOWNLOAD_LINKS.quark);
}

async function checkFallbackUpdate({ silent = false, notifyAvailable = false } = {}) {
  try {
    const response = await fetch(`${FALLBACK_UPDATE_URL}?t=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const update = await response.json();
    const latestVersion = update.version;
    if (latestVersion && compareVersions(latestVersion, app.getVersion()) > 0) {
      const status = { state: 'available', version: latestVersion, message: `发现新版本 v${latestVersion}` };
      sendUpdateStatus(status);
      if (!silent || notifyAvailable) {
        await showDownloadLinksDialog({ title: '发现新版本', message: status.message, detail: update.notes || '请选择一个下载入口。' });
      }
      return status;
    }
    const status = { state: 'not-available', message: '当前已经是最新版本。' };
    sendUpdateStatus(status);
    if (!silent) dialog.showMessageBox(mainWindow, { type: 'info', title: '检查更新', message: status.message });
    return status;
  } catch (error) {
    const status = { state: 'error', message: '检查更新失败：无法连接备用更新源。' };
    sendUpdateStatus(status);
    if (!silent) await showDownloadLinksDialog({ type: 'error', title: '检查更新失败', message: status.message, detail: `${error.message}\n\n你也可以通过下面的入口手动查看下载页面。` });
    return status;
  }
}

function setupAutoUpdater() {
  if (isPortableBuild()) {
    sendUpdateStatus({ state: 'portable', message: '便携版会通过备用更新源检查新版本。' });
    return;
  }
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = false;

  autoUpdater.on('checking-for-update', () => {
    sendUpdateStatus({ state: 'checking', message: '正在检查更新...' });
  });

  autoUpdater.on('update-available', async (info) => {
    sendUpdateStatus({ state: 'available', version: info.version, message: `发现新版本 v${info.version}` });
    const result = await dialog.showMessageBox(mainWindow, {
      type: 'info',
      title: '发现新版本',
      message: `发现新版本 v${info.version}`,
      detail: '安装版可以在应用内下载更新，也可以打开下载入口手动下载。',
      buttons: ['应用内下载', 'GitHub', '百度网盘', '夸克网盘', '稍后'],
      defaultId: 0,
      cancelId: 4
    });
    if (result.response === 0) {
      sendUpdateStatus({ state: 'downloading', version: info.version, message: '正在下载更新...' });
      autoUpdater.downloadUpdate();
    } else if (result.response === 1) shell.openExternal(DOWNLOAD_LINKS.github);
    else if (result.response === 2) shell.openExternal(DOWNLOAD_LINKS.baidu);
    else if (result.response === 3) shell.openExternal(DOWNLOAD_LINKS.quark);
  });

  autoUpdater.on('update-not-available', () => {
    const status = { state: 'not-available', message: '当前已经是最新版本。' };
    sendUpdateStatus(status);
    if (manualUpdateCheck) dialog.showMessageBox(mainWindow, { type: 'info', title: '检查更新', message: status.message });
    manualUpdateCheck = false;
  });

  autoUpdater.on('download-progress', (progress) => {
    sendUpdateStatus({ state: 'downloading', percent: progress.percent, message: `Downloading update... ${Math.round(progress.percent)}%` });
  });

  autoUpdater.on('update-downloaded', async (info) => {
    updateReadyToInstall = true;
    sendUpdateStatus({ state: 'downloaded', version: info.version, message: '更新已下载，重启后即可安装。' });
    const result = await dialog.showMessageBox(mainWindow, {
      type: 'info',
      title: '更新已准备好',
      message: `v${info.version} 已下载完成`,
      detail: '是否现在重启应用并安装更新？',
      buttons: ['立即重启安装', '稍后'],
      defaultId: 0,
      cancelId: 1
    });
    if (result.response === 0) autoUpdater.quitAndInstall(false, true);
  });

  autoUpdater.on('error', async (error) => {
    const wasManual = manualUpdateCheck;
    manualUpdateCheck = false;
    sendUpdateStatus({ state: 'checking', message: '自动更新源连接失败，正在尝试备用更新源...' });
    const fallbackStatus = await checkFallbackUpdate({ silent: !wasManual, notifyAvailable: true });
    if (fallbackStatus.state === 'error' && !wasManual) {
      sendUpdateStatus({ state: 'error', message: `检查更新失败：${error.message}` });
    }
  });
}

function scheduleStartupUpdateCheck() {
  setTimeout(() => {
    if (!app.isPackaged) {
      sendUpdateStatus({ state: 'dev', message: 'Update checks are disabled in development mode.' });
      return;
    }
    if (isPortableBuild()) {
      checkFallbackUpdate({ silent: true, notifyAvailable: true });
      return;
    }
    autoUpdater.checkForUpdates().catch(() => checkFallbackUpdate({ silent: true, notifyAvailable: true }));
  }, 3000);
}

app.whenReady().then(() => {
  ipcMain.handle('library:get-root', async () => {
    const settings = await getSettings();
    const libraryRoots = normalizeLibraryRoots(settings);
    if (JSON.stringify(libraryRoots) !== JSON.stringify(settings.libraryRoots || [])) {
      await saveSettings({ ...settings, libraryRoot: libraryRoots[0] || null, libraryRoots });
    }
    return libraryRoots;
  });

  ipcMain.handle('library:choose-root', async () => {
    const result = await dialog.showOpenDialog({
      title: '选择 Wallpaper 保存目录',
      properties: ['openDirectory', 'createDirectory', 'multiSelections']
    });
    if (result.canceled || !result.filePaths[0]) return null;
    const settings = await getSettings();
    const libraryRoots = compactLibraryRoots([...normalizeLibraryRoots(settings), ...result.filePaths]);
    await saveSettings({ ...settings, libraryRoot: libraryRoots[0] || null, libraryRoots });
    return libraryRoots;
  });

  ipcMain.handle('library:remove-root', async (_event, rootPath) => {
    const settings = await getSettings();
    const removeKey = canonicalPath(rootPath);
    const libraryRoots = normalizeLibraryRoots(settings).filter((root) => canonicalPath(root) !== removeKey);
    await saveSettings({ ...settings, libraryRoot: libraryRoots[0] || null, libraryRoots });
    return libraryRoots;
  });

  ipcMain.handle('library:scan', async (_event, rootPath) => {
    if (!rootPath) return [];
    return Array.isArray(rootPath) ? scanLibraries(rootPath) : scanLibrary(rootPath);
  });

  ipcMain.handle('library:get-steam-status-cache', async () => normalizeSteamStatusCache(await getSettings()));

  ipcMain.handle('library:save-steam-status-cache', async (_event, statusCache) => {
    const settings = await getSettings();
    settings.steamStatusByWallpaper = statusCache && typeof statusCache === 'object' ? statusCache : {};
    await saveSettings(settings);
    return settings.steamStatusByWallpaper;
  });

  ipcMain.handle('library:cancel-steam-status-check', async (_event, checkId) => {
    if (checkId) canceledSteamChecks.add(checkId);
    const contentWindow = steamContentWindows.get(checkId);
    if (contentWindow && !contentWindow.isDestroyed()) contentWindow.destroy();
    steamContentWindows.delete(checkId);
    return true;
  });

  ipcMain.handle('library:check-steam-status', async (event, { items, delayMs, checkId, autoContentCheck } = {}) => {
    const targets = Array.isArray(items) ? items : [];
    const crawlDelay = Math.max(STEAM_CHECK_MIN_DELAY_MS, Math.min(Number(delayMs) || STEAM_CHECK_DELAY_MS, STEAM_CHECK_MAX_DELAY_MS));
    const results = [];
    let canceled = false;
    if (checkId) canceledSteamChecks.delete(checkId);
    for (let index = 0; index < targets.length; index += 1) {
      if (checkId && canceledSteamChecks.has(checkId)) {
        canceled = true;
        break;
      }
      const target = targets[index] || {};
      const { rootPath, folderPath, name } = target;
      event.sender.send('library:steam-check-progress', {
        checkId,
        phase: 'start',
        checked: index,
        total: targets.length,
        folderPath,
        currentName: name || path.basename(folderPath || '')
      });
      let result;
      if (!rootPath || !folderPath || !isInsideRoot(rootPath, folderPath) || path.dirname(folderPath) !== rootPath) {
        result = { folderPath, status: 'error', message: '本地路径不属于已添加的壁纸目录。' };
      } else {
        const itemId = getWorkshopIdFromFolder(folderPath);
        if (!itemId) {
          result = { folderPath, status: 'skipped', message: '文件夹名不是 Steam Workshop ID。' };
        } else {
          result = { folderPath, ...(await checkSteamWorkshopItem(itemId, { autoContentCheck: Boolean(autoContentCheck), checkId })) };
        }
      }
      results.push(result);
      event.sender.send('library:steam-check-progress', {
        checkId,
        phase: 'done',
        checked: index + 1,
        total: targets.length,
        folderPath,
        currentName: name || path.basename(folderPath || ''),
        result
      });
      if (index < targets.length - 1) {
        const completedSleep = await sleepSteamCheck(crawlDelay, checkId);
        if (!completedSleep) {
          canceled = true;
          break;
        }
      }
    }
    const settings = await getSettings();
    const statusCache = normalizeSteamStatusCache(settings);
    results.forEach((result) => {
      const matched = targets.find((target) => target.folderPath === result.folderPath);
      if (!matched?.rootPath || !result.folderPath) return;
      statusCache[steamStatusKey(matched.rootPath, path.basename(result.folderPath))] = {
        ...result,
        rootPath: matched.rootPath,
        folderName: path.basename(result.folderPath),
        checkedAt: Date.now()
      };
    });
    settings.steamStatusByWallpaper = statusCache;
    await saveSettings(settings);
    if (checkId) canceledSteamChecks.delete(checkId);
    return { results, canceled };
  });

  ipcMain.handle('library:rename', async (_event, { rootPath, folderPath, newName }) => {
    const cleanName = String(newName || '').trim();
    if (!cleanName || cleanName.length > 100) {
      throw new Error('Invalid operation.');
    }
    if (!isInsideRoot(rootPath, folderPath) || path.dirname(folderPath) !== rootPath) {
      throw new Error('Invalid operation.');
    }
    const settings = await getSettings();
    const originalName = path.basename(folderPath);
    const allDisplayNames = settings.displayNamesByRoot || {};
    const displayNames = allDisplayNames[rootPath] || {};
    if (cleanName === originalName) delete displayNames[originalName];
    else displayNames[originalName] = cleanName;
    allDisplayNames[rootPath] = displayNames;
    await saveSettings({ ...settings, displayNamesByRoot: allDisplayNames });
    return cleanName;
  });

  ipcMain.handle('library:delete', async (_event, { rootPath, folderPath }) => {
    if (!isInsideRoot(rootPath, folderPath) || path.dirname(folderPath) !== rootPath) {
      throw new Error('Invalid operation.');
    }
    await fs.rm(folderPath, { recursive: true, force: true, maxRetries: 2 });
    const settings = await getSettings();
    const displayNames = settings.displayNamesByRoot?.[rootPath];
    if (displayNames) {
      delete displayNames[path.basename(folderPath)];
      await saveSettings(settings);
    }
    await updateLibraryData(rootPath, (data) => {
      const originalName = path.basename(folderPath);
      delete data.favorites[originalName];
    });
    await updateCollections((collections) => {
      const removedId = wallpaperKey(rootPath, path.basename(folderPath));
      collections.forEach((collection) => {
        collection.wallpaperIds = collection.wallpaperIds.filter((id) => id !== removedId);
      });
    });
  });

  ipcMain.handle('library:move-many', async (_event, { rootPath, folderPaths }) => {
    const pathsToMove = Array.isArray(folderPaths) ? [...new Set(folderPaths)] : [];
    if (!rootPath || !pathsToMove.length) return { moved: 0 };
    for (const folderPath of pathsToMove) {
      if (!isInsideRoot(rootPath, folderPath) || path.dirname(folderPath) !== rootPath) {
        throw new Error('Invalid operation.');
      }
    }
    const result = await dialog.showOpenDialog({
      title: '选择要移动到的文件夹',
      properties: ['openDirectory', 'createDirectory']
    });
    if (result.canceled || !result.filePaths[0]) return { moved: 0, canceled: true };
    const destinationRoot = result.filePaths[0];
    if (path.resolve(destinationRoot) === path.resolve(rootPath)) {
      throw new Error('Invalid operation.');
    }
    if (pathsToMove.some((folderPath) => isSameOrInside(folderPath, destinationRoot))) {
      throw new Error('Invalid operation.');
    }
    let moved = 0;
    const movedNames = [];
    for (const folderPath of pathsToMove) {
      const originalName = path.basename(folderPath);
      const destinationPath = await getUniqueDestination(destinationRoot, originalName);
      await moveFolder(folderPath, destinationPath);
      moved += 1;
      movedNames.push(originalName);
    }
    const settings = await getSettings();
    const displayNames = settings.displayNamesByRoot?.[rootPath];
    if (displayNames) {
      movedNames.forEach((name) => delete displayNames[name]);
      await saveSettings(settings);
    }
    await updateLibraryData(rootPath, (data) => {
      movedNames.forEach((name) => {
        delete data.favorites[name];
      });
    });
    await updateCollections((collections) => {
      const movedIdSet = new Set(movedNames.map((name) => wallpaperKey(rootPath, name)));
      collections.forEach((collection) => {
        collection.wallpaperIds = collection.wallpaperIds.filter((id) => !movedIdSet.has(id));
      });
    });
    return { moved };
  });

  ipcMain.handle('collections:get', async () => ({ collections: getGlobalCollections(await getSettings()) }));

  ipcMain.handle('collections:create', async (_event, { rootPath, name, blurPreviews }) => {
    const cleanName = String(name || '').trim();
    if (!cleanName || cleanName.length > 50) throw new Error('Invalid operation.');
    const data = await updateCollections((collections) => {
      if (collections.some((collection) => collection.name === cleanName)) throw new Error('Invalid operation.');
      collections.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name: cleanName, wallpaperIds: [], blurPreviews: Boolean(blurPreviews) });
    });
    return data.collections.at(-1);
  });

  ipcMain.handle('collections:delete', async (_event, { collectionId }) => updateCollections((collections) => {
    const index = collections.findIndex((collection) => collection.id === collectionId);
    if (index >= 0) collections.splice(index, 1);
  }));

  ipcMain.handle('app:get-customization', async () => (await getSettings()).customization || {});
  ipcMain.handle('app:save-customization', async (_event, customization) => {
    const settings = await getSettings();
    settings.customization = customization || {};
    await saveSettings(settings);
  });
  ipcMain.handle('app:choose-media', async (_event, type) => {
    const filters = type === 'font'
      ? [{ name: 'Files', extensions: ['ttf', 'otf', 'woff', 'woff2'] }]
      : type === 'image'
        ? [{ name: 'Files', extensions: ['jpg', 'jpeg', 'png', 'webp', 'gif'] }]
        : [{ name: 'Files', extensions: ['mp3', 'wav', 'ogg', 'm4a', 'flac'] }];
    const result = await dialog.showOpenDialog({ properties: ['openFile'], filters });
    return result.canceled ? null : result.filePaths[0];
  });
  ipcMain.handle('app:get-user-guide', async () => fs.readFile(path.join(__dirname, 'USER_GUIDE.md'), 'utf8'));
  ipcMain.handle('app:get-user-guide-state', async () => {
    const settings = await getSettings();
    const appVersion = app.getVersion();
    return {
      version: appVersion,
      content: await fs.readFile(path.join(__dirname, 'USER_GUIDE.md'), 'utf8'),
      shouldShowOnStartup: settings.userGuideDismissedVersion !== appVersion
    };
  });
  ipcMain.handle('app:set-user-guide-startup-visible', async (_event, visible) => {
    const settings = await getSettings();
    if (visible) {
      if (settings.userGuideDismissedVersion === app.getVersion()) delete settings.userGuideDismissedVersion;
    } else {
      settings.userGuideDismissedVersion = app.getVersion();
    }
    await saveSettings(settings);
    return settings.userGuideDismissedVersion !== app.getVersion();
  });

  ipcMain.handle('app:check-update', async (_event, manual = true) => {
    manualUpdateCheck = Boolean(manual);
    if (isPortableBuild()) {
      const status = { state: 'checking', message: '正在检查备用更新源...' };
      sendUpdateStatus(status);
      let result = status;
      if (manualUpdateCheck) {
        result = await checkFallbackUpdate({ silent: false });
      }
      manualUpdateCheck = false;
      return result;
    }
    if (!app.isPackaged) {
      const status = { state: 'dev', message: 'Update checks are disabled in development mode.' };
      sendUpdateStatus(status);
      return status;
    }
    const status = { state: 'checking', message: '正在检查更新...' };
    sendUpdateStatus(status);
    try {
      await autoUpdater.checkForUpdates();
      return status;
    } catch {
      return checkFallbackUpdate({ silent: false });
    }
  });

  ipcMain.handle('app:install-update', async () => {
    if (!updateReadyToInstall) return false;
    autoUpdater.quitAndInstall(false, true);
    return true;
  });

  ipcMain.handle('collections:toggle-favorite', async (_event, { rootPath, folderPath }) => {
    if (!isInsideRoot(rootPath, folderPath)) throw new Error('Invalid operation.');
    const originalName = path.basename(folderPath);
    const data = await updateLibraryData(rootPath, (library) => {
      if (library.favorites[originalName]) delete library.favorites[originalName];
      else library.favorites[originalName] = true;
    });
    return Boolean(data.favorites[originalName]);
  });

  ipcMain.handle('collections:toggle-wallpaper', async (_event, { rootPath, folderPath, collectionId }) => {
    if (!isInsideRoot(rootPath, folderPath)) throw new Error('Invalid operation.');
    const wallpaperId = wallpaperKey(rootPath, path.basename(folderPath));
    return updateCollections((collections) => {
      const collection = collections.find((item) => item.id === collectionId);
      if (!collection) throw new Error('Invalid operation.');
      if (collection.wallpaperIds.includes(wallpaperId)) {
        collection.wallpaperIds = collection.wallpaperIds.filter((id) => id !== wallpaperId);
      } else collection.wallpaperIds.push(wallpaperId);
    });
  });

  ipcMain.handle('collections:add-many', async (_event, { rootPath, folderPaths, collectionId }) => {
    const pathsToAdd = Array.isArray(folderPaths) ? [...new Set(folderPaths)] : [];
    if (!rootPath || !pathsToAdd.length) return getLibraryData(await getSettings(), rootPath);
    const wallpaperIds = pathsToAdd.map((folderPath) => {
      if (!isInsideRoot(rootPath, folderPath) || path.dirname(folderPath) !== rootPath) {
        throw new Error('Invalid operation.');
      }
      return wallpaperKey(rootPath, path.basename(folderPath));
    });
    return updateCollections((collections) => {
      const collection = collections.find((item) => item.id === collectionId);
      if (!collection) throw new Error('Invalid operation.');
      const existing = new Set(collection.wallpaperIds);
      wallpaperIds.forEach((id) => existing.add(id));
      collection.wallpaperIds = [...existing];
    });
  });

  ipcMain.handle('library:open-folder', async (_event, folderPath) => shell.openPath(folderPath));
  createWindow();
  setupAutoUpdater();
  scheduleStartupUpdateCheck();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
