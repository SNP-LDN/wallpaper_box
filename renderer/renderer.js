const api = window.wallpaperLibrary;
const APPLICATION_FILTER = 'application';
const APPLICATION_LABEL = '应用';
const elements = {
  path: document.querySelector('#library-path'), count: document.querySelector('#wallpaper-count'),
  grid: document.querySelector('#wallpaper-grid'), empty: document.querySelector('#empty-state'),
  sourceFilters: document.querySelector('#source-filters'),
  choose: document.querySelector('#choose-folder'), refresh: document.querySelector('#refresh'),
  emptyChoose: document.querySelector('#empty-choose'), dialog: document.querySelector('#rename-dialog'),
  form: document.querySelector('#rename-form'), input: document.querySelector('#rename-input'),
  sortBy: document.querySelector('#sort-by'), collectionFilter: document.querySelector('#collection-filter'),
  newCollection: document.querySelector('#new-collection'), collectionDialog: document.querySelector('#collection-dialog'),
  collectionList: document.querySelector('#collection-list'), collectionWallpaperName: document.querySelector('#collection-wallpaper-name'),
  newCollectionInput: document.querySelector('#new-collection-input'), createFromDialog: document.querySelector('#create-from-dialog'),
  layoutColumns: document.querySelector('#layout-columns'), sideNav: document.querySelector('#side-nav'), sidebarCollections: document.querySelector('#sidebar-collections'),
  manageDialog: document.querySelector('#manage-collections-dialog'), manageList: document.querySelector('#manage-collection-list'), manageInput: document.querySelector('#manage-collection-input'), manageCreate: document.querySelector('#manage-create-collection'), checkSteamStatus: document.querySelector('#check-steam-status')
  , manageBlur: document.querySelector('#manage-collection-blur'), applyBlur: document.querySelector('#apply-blur'), search: document.querySelector('#search-wallpapers'), openSettings: document.querySelector('#open-settings'), settingsDialog: document.querySelector('#settings-dialog'), language: document.querySelector('#setting-language'), background: document.querySelector('#setting-background'), theme: document.querySelector('#setting-theme'), opacity: document.querySelector('#setting-opacity'), fontSize: document.querySelector('#setting-font-size'), steamGlowColor: document.querySelector('#setting-steam-glow-color'), steamGlowSize: document.querySelector('#setting-steam-glow-size'), steamAutoContentCheck: document.querySelector('#setting-steam-auto-content-check'), chooseBackground: document.querySelector('#choose-background'), backgroundLabel: document.querySelector('#background-label'), chooseBgm: document.querySelector('#choose-bgm'), chooseFont: document.querySelector('#choose-font'), bgmLabel: document.querySelector('#bgm-label'), fontLabel: document.querySelector('#font-label'), stopBgm: document.querySelector('#stop-bgm'), resetSettings: document.querySelector('#reset-settings'), openUserGuide: document.querySelector('#open-user-guide'), userGuideDialog: document.querySelector('#user-guide-dialog'), guideContent: document.querySelector('#guide-content'), guideDontShow: document.querySelector('#guide-dont-show'), checkUpdate: document.querySelector('#check-update'), installUpdate: document.querySelector('#install-update'), updateStatus: document.querySelector('#update-status')
};
const textNodeOriginals = new WeakMap();
const attrOriginals = new WeakMap();
const EN_TEXT = new Map(Object.entries({
  '壁纸盒': 'Wallpaper Box',
  '本地壁纸管理': 'Local wallpaper manager',
  '全部壁纸': 'All wallpapers',
  '♥ 喜欢': '♥ Favorites',
  '应用': 'Applications',
  '我的收藏夹': 'My Collections',
  '⚙ 设置': '⚙ Settings',
  '不打开 Wallpaper Engine，也能整理本地残留壁纸。': 'Organize local Wallpaper Engine files without opening Wallpaper Engine.',
  '尚未选择文件夹': 'No folder selected',
  '搜索壁纸名称': 'Search wallpaper name',
  '排序': 'Sort',
  '按修改时间': 'Modified time',
  '按文件夹大小': 'Folder size',
  '按文件夹名称': 'Folder name',
  '查看': 'View',
  '布局': 'Layout',
  '自动': 'Auto',
  '2 列': '2 columns',
  '3 列': '3 columns',
  '4 列': '4 columns',
  '5 列': '5 columns',
  '6 列': '6 columns',
  '应用收藏夹模糊': 'Apply collection blur',
  '＋ 新建收藏夹': '+ New collection',
  '添加文件夹': 'Add folder',
  '检测下架': 'Check availability',
  '↻ 刷新': '↻ Refresh',
  '请选择 Wallpaper 的保存目录': 'Please choose the Wallpaper save directory',
  '识别': 'Recognizes',
  '这里还没有可展示的壁纸': 'No wallpapers to show yet',
  '请选择包含壁纸子文件夹的目录。每个壁纸文件夹需要含有 preview.jpg、preview.png 或 preview.gif。': 'Choose a folder containing wallpaper subfolders. Each wallpaper folder needs preview.jpg, preview.png, or preview.gif.',
  '修改显示名称': 'Edit display name',
  '这只会修改应用里的显示名称，不会改动本地壁纸文件夹或其中的文件。': 'This only changes the display name in the app. Local folders and files are not renamed.',
  '取消': 'Cancel',
  '保存': 'Save',
  '收藏夹': 'Collections',
  '选择要加入的收藏夹。': 'Choose collections to add this wallpaper to.',
  '新收藏夹名称': 'New collection name',
  '新建': 'Create',
  '完成': 'Done',
  '收藏夹管理': 'Manage Collections',
  '创建收藏夹后，可以从卡片右上角书签把壁纸加入其中。': 'After creating collections, use the bookmark on a card to add wallpapers.',
  '在此收藏夹中模糊预览图': 'Blur previews in this collection',
  '个性化设置': 'Settings',
  '界面语言': 'Language',
  '中文': 'Chinese',
  '背景色': 'Background color',
  '背景图片': 'Background image',
  '选择图片': 'Choose image',
  '未选择': 'Not selected',
  '主题色': 'Theme color',
  '界面透明度': 'Window opacity',
  '字体大小': 'Font size',
  '检测发光颜色': 'Check glow color',
  '检测发光大小': 'Check glow size',
  '自动确认 Steam 内容提示': 'Automatically confirm Steam content prompts',
  '背景音乐': 'Background music',
  '选择音频': 'Choose audio',
  '自定义字体': 'Custom font',
  '导入字体': 'Import font',
  '软件更新': 'Software update',
  '检查更新': 'Check updates',
  '重启安装': 'Restart to install',
  '安装版会自动检查更新，便携版会提示手动下载新版': 'Installed builds check automatically; portable builds prompt for manual downloads.',
  '查看用户手册': 'User guide',
  '恢复默认': 'Reset defaults',
  '停止音乐': 'Stop music',
  '壁纸盒使用手册': 'Wallpaper Box User Guide',
  '不再启动时显示，更新后会再次显示': 'Do not show on startup; show again after updates',
  '开始使用': 'Start',
  '已选择 0 个': '0 selected',
  '选择多个壁纸后，可以一次添加到收藏夹，或移动到其他文件夹。': 'Select wallpapers to add them to a collection or move them together.',
  '全选': 'Select all',
  '全不选': 'Select none',
  '取消选择': 'Clear selection',
  '添加到收藏夹': 'Add to collection',
  '移动到文件夹': 'Move to folder',
  '选择检测范围': 'Choose Check Scope',
  '只检测你选中的范围。每个 Steam 页面之间会休息 10 秒，减少被限流的概率。': 'Only the selected scope is checked. The app waits 10 seconds between Steam pages to reduce rate limiting.',
  '检测哪些壁纸': 'Wallpapers',
  '当前列表': 'Current list',
  '已选壁纸': 'Selected wallpapers',
  '全部本地壁纸': 'All local wallpapers',
  '检测哪些文件夹': 'Folders',
  '检测哪些状态': 'Statuses',
  '检测间隔': 'Check interval',
  '秒 / 个页面': 'seconds / page',
  '检测到没下架时，使用 Steam 官方标题作为软件内显示名': 'Use the official Steam title as the app display name when available',
  '开始检测': 'Start check',
  '正在检测 Steam 状态': 'Checking Steam Status',
  '准备开始...': 'Preparing...',
  '检测过程中会按你选择的间隔休息，请保持软件打开。': 'The app waits between checks. Keep it open while checking.',
  '取消检测': 'Cancel check',
  '后台检测': 'Run in background',
  'Steam 检测': 'Steam check',
  '未检测': 'Unchecked',
  '已检测：没下架': 'Checked: available',
  '已检测：疑似下架': 'Checked: possibly removed',
  '需要登录': 'Login required',
  '需要内容确认': 'Content confirmation',
  '请求过快': 'Rate limited',
  '检测失败': 'Check failed',
  '已跳过': 'Skipped',
  '状态未知': 'Unknown status',
  'Steam 可访问': 'Steam available',
  '疑似下架': 'Possibly removed',
  '内容确认': 'Content confirmation',
  '打开': 'Open',
  '删除': 'Delete',
  '启动': 'Launch',
  '打开目标文件夹': 'Open target folder',
  '指定程序': 'Choose program',
  '打开程序文件夹': 'Open program folder',
  '修改': 'Edit',
  '修改显示名称': 'Edit display name',
  '喜欢': 'Favorite',
  '选择': 'Select',
  '预览图无法读取': 'Preview could not be loaded',
  '全部文件夹': 'All folders',
  '移除这个文件夹来源，不删除本地文件': 'Remove this folder source without deleting local files',
  '未指定程序': 'No program selected',
  '已选择背景图片': 'Background image selected',
  '已选择本地音频': 'Local audio selected',
  '已导入字体': 'Font imported',
  '更新状态已变化': 'Update status changed',
  '正在检查更新...': 'Checking for updates...',
  '检查更新失败': 'Update check failed',
  '正在读取本地壁纸…': 'Reading local wallpapers...',
  '没有可检测的壁纸。': 'No wallpapers to check.',
  '还没有收藏夹。': 'No collections yet.',
  '还没有普通收藏夹，可以先加入“应用”，或在下方新建一个收藏夹。': 'No regular collections yet. You can add this to Applications, or create a collection below.',
  '赞助作者': 'Support the author',
  '❤️赞助作者❤️': 'Support the author',
  '无法更新喜欢状态': 'Unable to update favorite',
  '无法更新应用': 'Unable to update Applications',
  '无法更新收藏夹': 'Unable to update collection',
  '无法新建收藏夹': 'Unable to create collection',
  '无法添加所选壁纸': 'Unable to add selected wallpapers',
  '无法移动所选壁纸': 'Unable to move selected wallpapers',
  '无法指定程序': 'Unable to choose program',
  '无法启动': 'Unable to launch',
  '无法打开程序文件夹': 'Unable to open program folder',
  '移除文件夹来源失败': 'Failed to remove folder source',
  '当前已经是最新版本。': 'You are already on the latest version.',
  '发现新版本': 'New version found',
  '更新已下载，重启后即可安装。': 'Update downloaded. Restart to install.',
  '便携版会通过备用更新源检查新版本。': 'Portable builds check the fallback update source.',
  '正在检查备用更新源...': 'Checking fallback update source...',
  'Update checks are disabled in development mode.': 'Update checks are disabled in development mode.',
  '爱发电': 'Afdian',
  '哔哩哔哩': 'Bilibili'
}));

function isEnglish() {
  return (customization.language || 'zh-CN') === 'en-US';
}

function translateText(value) {
  const text = String(value ?? '');
  if (!isEnglish() || !text.trim()) return text;
  const leading = text.match(/^\s*/)?.[0] || '';
  const trailing = text.match(/\s*$/)?.[0] || '';
  const core = text.trim();
  if (EN_TEXT.has(core)) return `${leading}${EN_TEXT.get(core)}${trailing}`;
  const translated = core
    .replace(/^已添加 (\d+) 个文件夹：(.+)$/, '$1 folders added: $2')
    .replace(/^共找到 (\d+) 个本地壁纸$/, '$1 local wallpapers found')
    .replace(/^已选择 (\d+) 个$/, '$1 selected')
    .replace(/^应用 \((\d+)\)$/, 'Applications ($1)')
    .replace(/^喜欢 \((\d+)\)$/, 'Favorites ($1)')
    .replace(/^全部壁纸 \((\d+)\)$/, 'All wallpapers ($1)')
    .replace(/^收藏夹 · (.+)$/, 'Collection · $1')
    .replace(/^(.+) · (\d+) 张壁纸 · 模糊预览$/, '$1 · $2 wallpapers · blurred previews')
    .replace(/^(.+) · (\d+) 张壁纸$/, '$1 · $2 wallpapers')
    .replace(/^将“(.+)”加入一个或多个收藏夹。$/, 'Add "$1" to one or more collections.')
    .replace(/^将检测 (\d+) 个壁纸，预计至少 (\d+) 秒。$/, 'Will check $1 wallpapers. Estimated at least $2 seconds.')
    .replace(/^当前条件下没有需要检测的壁纸。$/, 'No wallpapers match the current check conditions.')
    .replace(/^当前没有已选壁纸$/, 'No wallpapers are selected')
    .replace(/^正在检测：(.+)（(\d+) \/ (\d+)）$/, 'Checking: $1 ($2 / $3)')
    .replace(/^正在检测：(\d+) \/ (\d+)$/, 'Checking: $1 / $2')
    .replace(/^正在检测 Steam 状态：(\d+) \/ (\d+)，当前：(.+)$/, 'Checking Steam status: $1 / $2, current: $3')
    .replace(/^正在检测 Steam 状态：(\d+) \/ (\d+)$/, 'Checking Steam status: $1 / $2')
    .replace(/^Steam 检测完成：可访问 (\d+) 个，疑似下架 (\d+) 个，需要登录 (\d+) 个，需要内容确认 (\d+) 个，请求过快 (\d+) 个，失败 (\d+) 个，已更新标题 (\d+) 个(，标题更新失败 (\d+) 个)?$/, (_match, available, unavailable, login, content, limited, failed, renamed, _failText, renameFailed) => (
      `Steam check complete: available ${available}, possibly removed ${unavailable}, login required ${login}, content confirmation ${content}, rate limited ${limited}, failed ${failed}, titles updated ${renamed}${renameFailed ? `, title update failed ${renameFailed}` : ''}`
    ))
    .replace(/^Steam 检测已取消：可访问 (\d+) 个，疑似下架 (\d+) 个，需要登录 (\d+) 个，需要内容确认 (\d+) 个，请求过快 (\d+) 个，失败 (\d+) 个，已更新标题 (\d+) 个(，标题更新失败 (\d+) 个)?$/, (_match, available, unavailable, login, content, limited, failed, renamed, _failText, renameFailed) => (
      `Steam check canceled: available ${available}, possibly removed ${unavailable}, login required ${login}, content confirmation ${content}, rate limited ${limited}, failed ${failed}, titles updated ${renamed}${renameFailed ? `, title update failed ${renameFailed}` : ''}`
    ))
    .replace(/^Steam 检测失败：(.+)$/, 'Steam check failed: $1')
    .replace(/^检查更新失败：(.+)$/, 'Update check failed: $1')
    .replace(/^发现新版本 v(.+)$/, 'New version found: v$1')
    .replace(/^无法更新喜欢状态：(.+)$/, 'Unable to update favorite: $1')
    .replace(/^无法更新应用：(.+)$/, 'Unable to update Applications: $1')
    .replace(/^无法更新收藏夹：(.+)$/, 'Unable to update collection: $1')
    .replace(/^无法新建收藏夹：(.+)$/, 'Unable to create collection: $1')
    .replace(/^无法添加所选壁纸：(.+)$/, 'Unable to add selected wallpapers: $1')
    .replace(/^无法移动所选壁纸：(.+)$/, 'Unable to move selected wallpapers: $1')
    .replace(/^无法指定程序：(.+)$/, 'Unable to choose program: $1')
    .replace(/^无法启动：(.+)$/, 'Unable to launch: $1')
    .replace(/^无法打开程序文件夹：(.+)$/, 'Unable to open program folder: $1')
    .replace(/^移除文件夹来源失败：(.+)$/, 'Failed to remove folder source: $1')
    .replace(/^删除失败：(.+)$/, 'Delete failed: $1')
    .replace(/^保存显示名称失败：(.+)$/, 'Failed to save display name: $1');
  return `${leading}${translated}${trailing}`;
}

function localizeDom(root = document.body) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    if (!textNodeOriginals.has(node)) textNodeOriginals.set(node, node.nodeValue);
    node.nodeValue = translateText(textNodeOriginals.get(node));
    node = walker.nextNode();
  }
  root.querySelectorAll?.('[placeholder], [title], [aria-label], [alt]').forEach((element) => {
    let originals = attrOriginals.get(element);
    if (!originals) {
      originals = {};
      attrOriginals.set(element, originals);
    }
    ['placeholder', 'title', 'aria-label', 'alt'].forEach((attr) => {
      if (!element.hasAttribute(attr)) return;
      if (!(attr in originals)) originals[attr] = element.getAttribute(attr);
      element.setAttribute(attr, translateText(originals[attr]));
    });
  });
}

function applyLanguage() {
  document.documentElement.lang = isEnglish() ? 'en-US' : 'zh-CN';
  document.title = translateText('壁纸盒');
  if (userGuideLoaded) renderUserGuideContent();
  localizeDom(document.body);
}

const nativeAlert = window.alert.bind(window);
const nativeConfirm = window.confirm.bind(window);
window.alert = (message) => nativeAlert(translateText(message));
window.confirm = (message) => nativeConfirm(translateText(message));
let rootPaths = [];
let rootPath = null;
let pendingWallpaper = null;
let wallpapers = [];
let collections = [];
let collectionWallpaper = null;
let customization = {};
let bgm = new Audio();
let userGuideLoaded = false;
let userGuideVersion = null;
let userGuideSourceContent = '';
const ENGLISH_USER_GUIDE = `# Wallpaper Box User Guide

Wallpaper Box helps you browse and manage local Wallpaper Engine folders without opening Wallpaper Engine.

## What's New

- Added Chinese / English UI switching in Settings.
- Added the Applications tab, where wallpapers can be linked to programs or media files.
- Improved Steam availability checks for selected wallpapers and title updates.
- Added compatibility recovery for collections and favorites saved by older builds or development builds.

## Basics

- Use Add folder to add one or more local wallpaper source folders.
- Use the bookmark on a card to add a wallpaper to Collections or Applications.
- In Applications, choose a program first, then use Launch or Open program folder.
- Use Check availability to inspect Steam Workshop status for the current list, selected wallpapers, or all wallpapers.
`;
const selectedWallpaperIds = new Set();
const selectedSourceRoots = new Set();
const steamStatusByFolder = new Map();
const steamStatusCache = {};
let visibleWallpaperIds = [];
let steamCheckDelaySeconds = 10;
let activeSteamCheckId = null;
let steamCheckInBackground = false;
let activeSteamCheckFolderPath = null;
const steamCheckStatuses = [
  ['unchecked', '未检测'],
  ['available', '已检测：没下架'],
  ['unavailable', '已检测：疑似下架'],
  ['login-required', '需要登录'],
  ['content-check', '需要内容确认'],
  ['rate-limited', '请求过快'],
  ['error', '检测失败'],
  ['skipped', '已跳过'],
  ['unknown', '状态未知']
];
const defaultSteamCheckStatuses = new Set(['unchecked', 'unavailable', 'login-required', 'content-check', 'rate-limited', 'error', 'unknown']);

function createBulkBar() {
  const statusRow = document.querySelector('.status-row');
  if (!statusRow) return;
  elements.bulkBar?.remove();
  const bar = document.createElement('section');
  bar.className = 'bulk-actions';
  bar.hidden = true;
  bar.innerHTML = `
    <div><strong id="bulk-count">已选择 0 个</strong><span>选择多个壁纸后，可以一次添加到收藏夹，或移动到其他文件夹。</span></div>
    <select id="bulk-collection" aria-label="收藏夹"></select>
    <button class="button secondary" type="button" id="select-visible">全选</button>
    <button class="button secondary" type="button" id="clear-selection">取消选择</button>
    <button class="button primary" type="button" id="bulk-add-collection">添加到收藏夹</button>
    <button class="button secondary" type="button" id="bulk-move">移动到文件夹</button>
  `;
  statusRow.after(bar);
  elements.bulkBar = bar;
  elements.bulkCount = bar.querySelector('#bulk-count');
  elements.bulkCollection = bar.querySelector('#bulk-collection');
  elements.selectVisible = bar.querySelector('#select-visible');
  elements.clearSelection = bar.querySelector('#clear-selection');
  elements.bulkAddCollection = bar.querySelector('#bulk-add-collection');
  elements.bulkMove = bar.querySelector('#bulk-move');
}

function ensureBulkBar() {
  const hasBulkControls = elements.bulkBar
    && elements.bulkCount
    && elements.bulkCollection
    && elements.selectVisible
    && elements.clearSelection
    && elements.bulkAddCollection
    && elements.bulkMove;
  if (hasBulkControls) return true;
  createBulkBar();
  return Boolean(elements.bulkBar
    && elements.bulkCount
    && elements.bulkCollection
    && elements.selectVisible
    && elements.clearSelection
    && elements.bulkAddCollection
    && elements.bulkMove);
}

function createSteamCheckDialog() {
  const dialog = document.createElement('dialog');
  dialog.id = 'steam-check-dialog';
  dialog.innerHTML = `
    <form method="dialog" id="steam-check-form">
      <h2>选择检测范围</h2>
      <p>只检测你选中的范围。每个 Steam 页面之间会休息 10 秒，减少被限流的概率。</p>
      <div class="steam-check-grid">
        <fieldset>
          <legend>检测哪些壁纸</legend>
          <label><input type="radio" name="steam-scope" value="visible" checked /> 当前列表</label>
          <label><input type="radio" name="steam-scope" value="selected" /> 已选壁纸</label>
          <label><input type="radio" name="steam-scope" value="all" /> 全部本地壁纸</label>
        </fieldset>
        <fieldset>
          <legend>检测哪些文件夹</legend>
          <div id="steam-check-roots" class="steam-check-options"></div>
        </fieldset>
        <fieldset>
          <legend>检测哪些状态</legend>
          <div id="steam-check-statuses" class="steam-check-options"></div>
        </fieldset>
      </div>
      <label class="steam-delay-control">检测间隔
        <input type="number" id="steam-check-delay" min="10" max="120" step="5" value="10" />
        <span>秒 / 个页面</span>
      </label>
      <label class="steam-title-control">
        <input type="checkbox" id="steam-check-rename" />
        <span>检测到没下架时，使用 Steam 官方标题作为软件内显示名</span>
      </label>
      <p class="steam-check-summary" id="steam-check-summary"></p>
      <div class="dialog-actions">
        <button class="button secondary" value="cancel">取消</button>
        <button class="button primary" value="confirm" id="steam-check-start">开始检测</button>
      </div>
    </form>
  `;
  document.body.append(dialog);
  elements.steamCheckDialog = dialog;
  elements.steamCheckForm = dialog.querySelector('#steam-check-form');
  elements.steamCheckRoots = dialog.querySelector('#steam-check-roots');
  elements.steamCheckStatuses = dialog.querySelector('#steam-check-statuses');
  elements.steamCheckDelay = dialog.querySelector('#steam-check-delay');
  elements.steamCheckRename = dialog.querySelector('#steam-check-rename');
  elements.steamCheckSummary = dialog.querySelector('#steam-check-summary');
  elements.steamCheckStart = dialog.querySelector('#steam-check-start');
}

function createSteamProgressDialog() {
  const dialog = document.createElement('dialog');
  dialog.id = 'steam-progress-dialog';
  dialog.innerHTML = `
    <form method="dialog">
      <h2>正在检测 Steam 状态</h2>
      <p id="steam-progress-text">准备开始...</p>
      <progress id="steam-progress-bar" value="0" max="1"></progress>
      <p class="steam-progress-note">检测过程中会按你选择的间隔休息，请保持软件打开。</p>
      <div class="dialog-actions">
        <button class="button secondary" type="button" id="steam-progress-cancel">取消检测</button>
        <button class="button primary" type="button" id="steam-progress-background">后台检测</button>
      </div>
    </form>
  `;
  document.body.append(dialog);
  elements.steamProgressDialog = dialog;
  elements.steamProgressText = dialog.querySelector('#steam-progress-text');
  elements.steamProgressBar = dialog.querySelector('#steam-progress-bar');
  elements.steamProgressCancel = dialog.querySelector('#steam-progress-cancel');
  elements.steamProgressBackground = dialog.querySelector('#steam-progress-background');

  const mini = document.createElement('button');
  mini.type = 'button';
  mini.id = 'steam-progress-mini';
  mini.hidden = true;
  mini.innerHTML = '<strong>Steam 检测</strong><span id="steam-progress-mini-text">0 / 0</span><progress id="steam-progress-mini-bar" value="0" max="1"></progress>';
  document.body.append(mini);
  elements.steamProgressMini = mini;
  elements.steamProgressMiniText = mini.querySelector('#steam-progress-mini-text');
  elements.steamProgressMiniBar = mini.querySelector('#steam-progress-mini-bar');
}

function createSteamErrorDialog() {
  const dialog = document.createElement('dialog');
  dialog.id = 'steam-error-dialog';
  dialog.innerHTML = `
    <form method="dialog">
      <h2>检测失败</h2>
      <p>当前壁纸检测失败，已暂停后续检测。你可以查看错误日志，然后选择继续检测剩余壁纸或结束检测。</p>
      <textarea id="steam-error-log" readonly spellcheck="false"></textarea>
      <div class="dialog-actions">
        <button class="button secondary" value="stop">结束检测</button>
        <button class="button primary" value="continue">继续检测</button>
      </div>
    </form>
  `;
  document.body.append(dialog);
  elements.steamErrorDialog = dialog;
  elements.steamErrorLog = dialog.querySelector('#steam-error-log');
}

function createSupportDialog() {
  const dialog = document.createElement('dialog');
  dialog.id = 'support-dialog';
  dialog.innerHTML = `
    <form method="dialog">
      <h2>\u2764\ufe0f\u8d5e\u52a9\u4f5c\u8005\u2764\ufe0f</h2>
      <div class="support-qrcodes">
        <figure>
          <img src="../support_me/wechat.png" alt="WeChat \u8d5e\u52a9\u7801" />
        </figure>
        <figure>
          <img src="../support_me/alipay.jpg" alt="Alipay \u8d5e\u52a9\u7801" />
        </figure>
        <figure>
          <img src="../support_me/venmo_qrcode.png" alt="Venmo \u8d5e\u52a9\u7801" />
        </figure>
      </div>
      <div class="dialog-actions">
        <button class="button primary" value="close">\u5b8c\u6210</button>
      </div>
    </form>
  `;
  document.body.append(dialog);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'settings-button support-author-button';
  button.textContent = '\u2764\ufe0f\u8d5e\u52a9\u4f5c\u8005\u2764\ufe0f';
  button.onclick = () => dialog.showModal();

  elements.openSettings.after(button);

  elements.supportDialog = dialog;
  elements.supportAuthor = button;
}

function showMessage(message) {
  elements.count.textContent = message;
  localizeDom(elements.count);
}

function folderLabel(folderPath) {
  return String(folderPath || '').split(/[\\/]/).filter(Boolean).at(-1) || folderPath;
}

function programLabel(programPath) {
  return programPath ? folderLabel(programPath) : '未指定程序';
}

function persistedSteamStatusKey(wallpaper) {
  return `${wallpaper.rootPath}::${wallpaper.originalName}`;
}

function normalizeDelaySeconds(value) {
  return Math.max(10, Math.min(Number(value) || 10, 120));
}

function isInvalidSteamTitle(title) {
  const value = String(title || '').trim().toLowerCase();
  return !value || /^(steam community(::|：)?\s*error|steam community|error)$/.test(value);
}

function rememberSteamStatus(wallpaper, result) {
  if (!wallpaper || !result) return;
  const officialTitle = isInvalidSteamTitle(result.officialTitle) ? null : result.officialTitle;
  const status = result.status === 'available' && result.officialTitle && isInvalidSteamTitle(result.officialTitle) ? 'unknown' : result.status;
  const saved = {
    ...result,
    status,
    officialTitle,
    rootPath: wallpaper.rootPath,
    folderName: wallpaper.originalName,
    checkedAt: Date.now()
  };
  steamStatusByFolder.set(wallpaper.folderPath, saved);
  steamStatusCache[persistedSteamStatusKey(wallpaper)] = saved;
}

async function saveSteamStatusCache() {
  await api.saveSteamStatusCache?.(steamStatusCache);
}

function loadSteamStatusesForWallpapers() {
  steamStatusByFolder.clear();
  wallpapers.forEach((wallpaper) => {
    const status = steamStatusCache[persistedSteamStatusKey(wallpaper)];
    if (status?.status === 'available' && status.officialTitle && isInvalidSteamTitle(status.officialTitle)) {
      status.status = 'unknown';
      status.officialTitle = null;
      status.message = '缓存中的 Steam 标题是错误页标题，请重新检测。';
    }
    if (status) steamStatusByFolder.set(wallpaper.folderPath, status);
  });
}

function updateSteamProgress(checked, total, currentName = '') {
  if (!elements.steamProgressDialog) return;
  const max = Math.max(total, 1);
  const value = Math.min(checked, total);
  elements.steamProgressBar.max = max;
  elements.steamProgressBar.value = value;
  elements.steamProgressText.textContent = currentName
    ? `正在检测：${currentName}（${checked} / ${total}）`
    : `正在检测：${checked} / ${total}`;
  elements.steamProgressMiniBar.max = max;
  elements.steamProgressMiniBar.value = value;
  elements.steamProgressMiniText.textContent = currentName
    ? `${checked} / ${total} · ${currentName}`
    : `${checked} / ${total}`;
  localizeDom(elements.steamProgressDialog);
  localizeDom(elements.steamProgressMini);
}

function formatSteamErrorLog(result, wallpaper) {
  const lines = [
    `时间：${new Date().toLocaleString()}`,
    `壁纸：${wallpaper?.name || result?.itemId || folderLabel(result?.folderPath) || '未知壁纸'}`,
    `文件夹：${result?.folderPath || wallpaper?.folderPath || '未知'}`,
    `Workshop ID：${result?.itemId || wallpaper?.originalName || '未知'}`,
    `Steam 链接：${result?.url || '未知'}`,
    `错误：${result?.message || '未知错误'}`
  ];
  return lines.join('\n');
}

function confirmContinueAfterSteamError(result, wallpaper) {
  return new Promise((resolve) => {
    const dialog = elements.steamErrorDialog;
    elements.steamErrorLog.value = formatSteamErrorLog(result, wallpaper);
    if (elements.steamProgressDialog.open) elements.steamProgressDialog.close();
    elements.steamProgressMini.hidden = true;
    dialog.addEventListener('close', () => {
      resolve(dialog.returnValue === 'continue');
    }, { once: true });
    dialog.showModal();
    elements.steamErrorLog.focus();
  });
}

function showSteamProgressDialog() {
  steamCheckInBackground = false;
  elements.steamProgressMini.hidden = true;
  if (!elements.steamProgressDialog.open) elements.steamProgressDialog.showModal();
}

function sendSteamCheckToBackground() {
  steamCheckInBackground = true;
  elements.steamProgressMini.hidden = false;
  if (elements.steamProgressDialog.open) elements.steamProgressDialog.close();
}

async function cancelSteamCheck() {
  if (!activeSteamCheckId) return;
  const checkId = activeSteamCheckId;
  elements.steamProgressCancel.disabled = true;
  elements.steamProgressText.textContent = '正在取消检测...';
  elements.steamProgressMiniText.textContent = '正在取消...';
  localizeDom(elements.steamProgressDialog);
  localizeDom(elements.steamProgressMini);
  await api.cancelSteamStatusCheck?.(checkId);
  if (activeSteamCheckId === checkId) {
    activeSteamCheckId = null;
    steamCheckInBackground = false;
    activeSteamCheckFolderPath = null;
    if (elements.steamProgressDialog.open) elements.steamProgressDialog.close();
    elements.steamProgressMini.hidden = true;
    elements.checkSteamStatus.disabled = false;
    elements.refresh.disabled = false;
    renderWallpapers();
  }
}

async function applyOfficialTitles(results, byFolder) {
  let renamed = 0;
  let failed = 0;
  for (const result of results) {
    if (result.status !== 'available' || !result.officialTitle || !result.folderPath) continue;
    if (isInvalidSteamTitle(result.officialTitle)) continue;
    const wallpaper = byFolder.get(result.folderPath);
    const officialTitle = result.officialTitle.trim().slice(0, 100);
    if (!wallpaper || wallpaper.name === officialTitle) continue;
    try {
      await api.rename({ rootPath: wallpaper.rootPath, folderPath: wallpaper.folderPath, newName: officialTitle });
      renamed += 1;
    } catch {
      failed += 1;
    }
  }
  return { renamed, failed };
}

async function loadCollectionsForRoots() {
  const data = await api.getCollections(rootPath);
  return data.collections || [];
}

function normalizeWallpaperCollections(items) {
  return items;
}

function setRootPaths(paths) {
  rootPaths = [...new Set((Array.isArray(paths) ? paths : [paths]).filter(Boolean))];
  rootPath = rootPaths[0] || null;
  [...selectedSourceRoots].forEach((path) => { if (!rootPaths.includes(path)) selectedSourceRoots.delete(path); });
  updatePathLabel();
  renderSourceFilters();
}

function updatePathLabel() {
  if (!rootPaths.length) {
    elements.path.textContent = '尚未选择文件夹';
  } else if (rootPaths.length === 1) {
    elements.path.textContent = rootPaths[0];
  } else {
    elements.path.textContent = `已添加 ${rootPaths.length} 个文件夹：${rootPaths.map(folderLabel).join('、')}`;
  }
}

function renderSourceFilters() {
  if (!elements.sourceFilters) return;
  elements.sourceFilters.hidden = rootPaths.length === 0;
  elements.sourceFilters.replaceChildren();
  if (!rootPaths.length) return;
  if (rootPaths.length > 1) {
    const all = document.createElement('button');
    all.type = 'button';
    all.className = 'source-chip source-all';
    all.textContent = '全部文件夹';
    all.classList.toggle('active', selectedSourceRoots.size === 0);
    all.onclick = () => {
      selectedSourceRoots.clear();
      renderSourceFilters();
      renderWallpapers();
    };
    elements.sourceFilters.append(all);
  }
  elements.sourceFilters.append(...rootPaths.map((sourcePath) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'source-chip';
    button.title = sourcePath;
    button.classList.toggle('active', selectedSourceRoots.has(sourcePath));
    const label = document.createElement('span');
    label.textContent = folderLabel(sourcePath);
    const remove = document.createElement('span');
    remove.className = 'source-remove';
    remove.textContent = '×';
    remove.title = '移除这个文件夹来源，不删除本地文件';
    button.append(label, remove);
    button.onclick = () => {
      if (selectedSourceRoots.has(sourcePath)) selectedSourceRoots.delete(sourcePath);
      else selectedSourceRoots.add(sourcePath);
      renderSourceFilters();
      renderWallpapers();
    };
    remove.onclick = (event) => {
      event.stopPropagation();
      removeRootPath(sourcePath);
    };
    return button;
  }));
  applyLanguage();
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length);
  return `${(bytes / (1024 ** index)).toFixed(index > 1 ? 1 : 0)} ${units[index - 1]}`;
}

function steamStatusText(status) {
  if (!status) return '';
  if (status.status === 'available') return 'Steam 可访问';
  if (status.status === 'unavailable') return '疑似下架';
  if (status.status === 'login-required') return '需要登录';
  if (status.status === 'content-check') return '内容确认';
  if (status.status === 'rate-limited') return '请求过快';
  if (status.status === 'skipped') return '未检测';
  if (status.status === 'error') return '检测失败';
  return '状态未知';
}

function steamStatusTitle(status) {
  if (!status) return '';
  return [status.message, status.url].filter(Boolean).join('\n');
}

function renderWallpapers() {
  const sortBy = elements.sortBy.value;
  const filter = elements.collectionFilter.value;
  const query = elements.search.value.trim().toLocaleLowerCase();
  const visible = wallpapers.filter((wallpaper) => {
    if (selectedSourceRoots.size && !selectedSourceRoots.has(wallpaper.rootPath)) return false;
    if (query && !wallpaper.name.toLocaleLowerCase().includes(query)) return false;
    if (filter === 'favorite') return wallpaper.favorite;
    if (filter === APPLICATION_FILTER) return wallpaper.inApplicationShelf;
    if (filter.startsWith('collection:')) return wallpaper.collectionIds.includes(filter.slice('collection:'.length));
    return true;
  });
  const sorted = [...visible].sort((a, b) => {
    if (sortBy === 'size') return b.size - a.size;
    if (sortBy === 'name') return a.name.localeCompare(b.name, 'zh-CN', { numeric: true, sensitivity: 'base' });
    return b.modifiedAt - a.modifiedAt;
  });
  visibleWallpaperIds = sorted.map((wallpaper) => wallpaper.id);
  elements.grid.replaceChildren(...sorted.map((wallpaper) => {
    const hasBlurCollection = collections.some((collection) => collection.blurPreviews && wallpaper.collectionIds.includes(collection.id));
    return createCard(wallpaper, elements.applyBlur.checked && hasBlurCollection);
  }));
  elements.grid.style.gridTemplateColumns = elements.layoutColumns.value === 'auto' ? '' : `repeat(${elements.layoutColumns.value}, minmax(0, 1fr))`;
  elements.empty.hidden = sorted.length > 0;
  elements.grid.hidden = sorted.length === 0;
  updateBulkBar();
  applyLanguage();
}

function selectFilter(filter) { elements.collectionFilter.value = filter; renderWallpapers(); renderSidebar(); }
function renderSidebar() {
  const current = elements.collectionFilter.value;
  elements.sideNav.querySelectorAll('[data-filter]').forEach((button) => {
    if (button.dataset.filter === APPLICATION_FILTER) {
      const count = wallpapers.filter((wallpaper) => wallpaper.inApplicationShelf).length;
      button.textContent = `${APPLICATION_LABEL} (${count})`;
    }
    button.classList.toggle('active', button.dataset.filter === current);
  });
  elements.sidebarCollections.replaceChildren(...collections.map((collection) => {
    const button = document.createElement('button'); button.dataset.filter = `collection:${collection.id}`; button.textContent = `${collection.name} (${collection.wallpaperIds.length})`; button.classList.toggle('active', button.dataset.filter === current); button.onclick = () => selectFilter(button.dataset.filter); return button;
  }));
  applyLanguage();
}

function renderCollectionFilter() {
  const previous = elements.collectionFilter.value;
  elements.collectionFilter.replaceChildren(
    new Option('全部壁纸', 'all'),
    new Option('♥ 喜欢', 'favorite'),
    new Option(APPLICATION_LABEL, APPLICATION_FILTER),
    ...collections.map((collection) => new Option(`收藏夹 · ${collection.name}`, `collection:${collection.id}`))
  );
  elements.collectionFilter.value = [...elements.collectionFilter.options].some((option) => option.value === previous) ? previous : 'all';
  if (ensureBulkBar()) {
    elements.bulkCollection.replaceChildren(
      new Option(APPLICATION_LABEL, APPLICATION_FILTER),
      ...collections.map((collection) => new Option(collection.name, collection.id))
    );
    elements.bulkAddCollection.disabled = selectedWallpaperIds.size === 0 || !elements.bulkCollection.options.length;
  }
  renderSidebar();
  applyLanguage();
}

function createCard(wallpaper, blurPreviews = false) {
  const isApplicationView = elements.collectionFilter.value === APPLICATION_FILTER;
  const actionsHtml = isApplicationView
    ? wallpaper.applicationPath
      ? '<button type="button" class="launch">启动</button><button type="button" class="open-target">打开目标文件夹</button><button type="button" class="set-program">指定程序</button><button type="button" class="open-program-folder">打开程序文件夹</button>'
      : '<button type="button" class="set-program">指定程序</button><button type="button" class="open-target">打开目标文件夹</button>'
    : '<button type="button" class="open">打开</button><button type="button" class="delete">删除</button>';
  const metaText = isApplicationView && wallpaper.applicationPath
    ? `${formatSize(wallpaper.size)} · ${programLabel(wallpaper.applicationPath)}`
    : formatSize(wallpaper.size);
  const card = document.createElement('article');
  card.className = `wallpaper-card ${blurPreviews ? 'preview-blurred' : ''}`;
  card.classList.toggle('application-card', isApplicationView);
  card.classList.toggle('is-selected', selectedWallpaperIds.has(wallpaper.id));
  card.classList.toggle('is-steam-checking', activeSteamCheckFolderPath === wallpaper.folderPath);
  const steamStatus = steamStatusByFolder.get(wallpaper.folderPath);
  if (steamStatus?.status) card.classList.add(`steam-${steamStatus.status}`);
  const preview = document.createElement('img');
  preview.src = api.toFileUrl(wallpaper.previewPath);
  preview.alt = wallpaper.name;
  preview.loading = 'lazy';
  preview.addEventListener('error', () => { preview.alt = '预览图无法读取'; });
  card.innerHTML = `<button type="button" class="bookmark ${wallpaper.collectionIds.length || wallpaper.inApplicationShelf ? 'is-collected' : ''}" title="收藏夹" aria-label="收藏夹"></button><div class="preview-wrap"><button type="button" class="favorite ${wallpaper.favorite ? 'is-favorite' : ''}" title="喜欢" aria-label="喜欢"><img src="../assets/heart-outline.png" alt="" /></button></div><div class="card-info"><div class="card-name-row"><p class="card-name" title="${escapeHtml(wallpaper.name)}">${escapeHtml(wallpaper.name)}</p><button type="button" class="rename icon-button" title="修改显示名称"><img src="../assets/pencil.png" alt="修改" /></button></div><p class="card-meta" title="${escapeHtml(metaText)}">${escapeHtml(metaText)}</p><div class="card-actions ${isApplicationView ? 'application-actions' : ''}">${actionsHtml}</div></div>`;
  const selector = document.createElement('label');
  selector.className = 'select-card';
  selector.title = '选择';
  selector.innerHTML = `<input type="checkbox" ${selectedWallpaperIds.has(wallpaper.id) ? 'checked' : ''} /><span>选择</span>`;
  selector.querySelector('input').onchange = (event) => {
    toggleSelected(wallpaper.id, event.currentTarget.checked);
    card.classList.toggle('is-selected', event.currentTarget.checked);
  };
  card.prepend(selector);
  if (activeSteamCheckFolderPath === wallpaper.folderPath) {
    const glow = document.createElement('div');
    glow.className = 'steam-glow-blocks';
    glow.setAttribute('aria-hidden', 'true');
    const addGlowBlock = (edge, index, total, delayOffset = 0, position = null) => {
      const block = document.createElement('span');
      block.className = `edge-${edge}`;
      if (position) {
        Object.entries(position).forEach(([key, value]) => block.style.setProperty(key, value));
      } else {
        block.style.setProperty('--p', `${8 + ((index + 0.5) / total) * 84}%`);
      }
      block.style.setProperty('--d', `${(index + delayOffset) * 0.035}s`);
      glow.append(block);
    };
    for (let index = 0; index < 16; index += 1) addGlowBlock('top', index, 16);
    for (let index = 0; index < 20; index += 1) addGlowBlock('right', index, 20, 16);
    for (let index = 0; index < 16; index += 1) addGlowBlock('bottom', index, 16, 36);
    for (let index = 0; index < 20; index += 1) addGlowBlock('left', index, 20, 52);
    [
      ['corner-tl', '--x', 'calc(15px * var(--steam-glow-size))', '--y', 'calc(2px * var(--steam-glow-size))'], ['corner-tl', '--x', 'calc(9px * var(--steam-glow-size))', '--y', 'calc(4px * var(--steam-glow-size))'], ['corner-tl', '--x', 'calc(4px * var(--steam-glow-size))', '--y', 'calc(9px * var(--steam-glow-size))'], ['corner-tl', '--x', 'calc(2px * var(--steam-glow-size))', '--y', 'calc(15px * var(--steam-glow-size))'], ['corner-tl', '--x', 'calc(7px * var(--steam-glow-size))', '--y', 'calc(7px * var(--steam-glow-size))'],
      ['corner-tr', '--x', 'calc(15px * var(--steam-glow-size))', '--y', 'calc(2px * var(--steam-glow-size))'], ['corner-tr', '--x', 'calc(9px * var(--steam-glow-size))', '--y', 'calc(4px * var(--steam-glow-size))'], ['corner-tr', '--x', 'calc(4px * var(--steam-glow-size))', '--y', 'calc(9px * var(--steam-glow-size))'], ['corner-tr', '--x', 'calc(2px * var(--steam-glow-size))', '--y', 'calc(15px * var(--steam-glow-size))'], ['corner-tr', '--x', 'calc(7px * var(--steam-glow-size))', '--y', 'calc(7px * var(--steam-glow-size))'],
      ['corner-br', '--x', 'calc(15px * var(--steam-glow-size))', '--y', 'calc(2px * var(--steam-glow-size))'], ['corner-br', '--x', 'calc(9px * var(--steam-glow-size))', '--y', 'calc(4px * var(--steam-glow-size))'], ['corner-br', '--x', 'calc(4px * var(--steam-glow-size))', '--y', 'calc(9px * var(--steam-glow-size))'], ['corner-br', '--x', 'calc(2px * var(--steam-glow-size))', '--y', 'calc(15px * var(--steam-glow-size))'], ['corner-br', '--x', 'calc(7px * var(--steam-glow-size))', '--y', 'calc(7px * var(--steam-glow-size))'],
      ['corner-bl', '--x', 'calc(15px * var(--steam-glow-size))', '--y', 'calc(2px * var(--steam-glow-size))'], ['corner-bl', '--x', 'calc(9px * var(--steam-glow-size))', '--y', 'calc(4px * var(--steam-glow-size))'], ['corner-bl', '--x', 'calc(4px * var(--steam-glow-size))', '--y', 'calc(9px * var(--steam-glow-size))'], ['corner-bl', '--x', 'calc(2px * var(--steam-glow-size))', '--y', 'calc(15px * var(--steam-glow-size))'], ['corner-bl', '--x', 'calc(7px * var(--steam-glow-size))', '--y', 'calc(7px * var(--steam-glow-size))']
    ].forEach(([edge, xKey, xValue, yKey, yValue], index) => addGlowBlock(edge, index, 20, 72, { [xKey]: xValue, [yKey]: yValue }));
    card.append(glow);
  }
  card.querySelector('.preview-wrap').prepend(preview);
  if (steamStatus) {
    const badge = document.createElement('a');
    badge.className = `steam-status-badge ${steamStatus.status || 'unknown'}`;
    badge.href = steamStatus.url || `https://steamcommunity.com/sharedfiles/filedetails/?id=${encodeURIComponent(wallpaper.originalName)}`;
    badge.target = '_blank';
    badge.rel = 'noreferrer';
    badge.textContent = steamStatusText(steamStatus);
    badge.title = steamStatusTitle(steamStatus);
    card.querySelector('.preview-wrap').append(badge);
  }
  card.querySelector('.open')?.addEventListener('click', () => api.openFolder(wallpaper.folderPath));
  card.querySelector('.open-target')?.addEventListener('click', () => api.openFolder(wallpaper.folderPath));
  card.querySelector('.set-program')?.addEventListener('click', () => chooseApplicationProgram(wallpaper));
  card.querySelector('.launch')?.addEventListener('click', () => launchApplicationProgram(wallpaper));
  card.querySelector('.open-program-folder')?.addEventListener('click', () => openApplicationProgramFolder(wallpaper));
  card.querySelector('.rename').onclick = () => openRename(wallpaper);
  card.querySelector('.delete')?.addEventListener('click', () => removeWallpaper(wallpaper));
  card.querySelector('.favorite').onclick = (event) => toggleFavorite(wallpaper, event.currentTarget);
  card.querySelector('.bookmark').onclick = () => openCollectionDialog(wallpaper);
  return card;
}
function escapeHtml(value) { return value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]); }

function toggleSelected(wallpaperId, selected) {
  if (selected) selectedWallpaperIds.add(wallpaperId);
  else selectedWallpaperIds.delete(wallpaperId);
  updateBulkBar();
}

function getSelectedWallpapers() {
  const byId = new Map(wallpapers.map((wallpaper) => [wallpaper.id, wallpaper]));
  return [...selectedWallpaperIds].map((id) => byId.get(id)).filter(Boolean);
}

function getVisibleWallpapers() {
  const byId = new Map(wallpapers.map((wallpaper) => [wallpaper.id, wallpaper]));
  return visibleWallpaperIds.map((id) => byId.get(id)).filter(Boolean);
}

function steamStatusKey(wallpaper) {
  return steamStatusByFolder.get(wallpaper.folderPath)?.status || 'unchecked';
}

function getSteamDialogTargets() {
  const scope = elements.steamCheckForm.querySelector('[name="steam-scope"]:checked')?.value || 'visible';
  if (scope === 'selected') return getSelectedWallpapers();
  const rootFilters = new Set([...elements.steamCheckRoots.querySelectorAll('input:checked')].map((input) => input.value));
  const statusFilters = new Set([...elements.steamCheckStatuses.querySelectorAll('input:checked')].map((input) => input.value));
  const base = scope === 'all' ? wallpapers : getVisibleWallpapers();
  return base.filter((wallpaper) => {
    if (rootFilters.size && !rootFilters.has(wallpaper.rootPath)) return false;
    return statusFilters.has(steamStatusKey(wallpaper));
  });
}

function updateSteamCheckSummary() {
  const targets = getSteamDialogTargets();
  const delaySeconds = normalizeDelaySeconds(elements.steamCheckDelay?.value);
  const seconds = Math.max(0, (targets.length - 1) * delaySeconds);
  elements.steamCheckSummary.textContent = targets.length
    ? `将检测 ${targets.length} 个壁纸，预计至少 ${Math.ceil(seconds)} 秒。`
    : '当前条件下没有需要检测的壁纸。';
  elements.steamCheckStart.disabled = targets.length === 0;
  localizeDom(elements.steamCheckSummary);
}

function renderSteamCheckDialog() {
  const selectedCount = getSelectedWallpapers().length;
  const selectedScope = elements.steamCheckForm.querySelector('[value="selected"]');
  selectedScope.disabled = selectedCount === 0;
  selectedScope.parentElement.title = selectedCount ? '' : '当前没有已选壁纸';
  if (selectedCount > 0) selectedScope.checked = true;
  elements.steamCheckRoots.replaceChildren(...rootPaths.map((sourcePath) => {
    const label = document.createElement('label');
    const checked = selectedSourceRoots.size === 0 || selectedSourceRoots.has(sourcePath);
    label.innerHTML = `<input type="checkbox" value="${escapeHtml(sourcePath)}" ${checked ? 'checked' : ''} /> <span>${escapeHtml(folderLabel(sourcePath))}</span>`;
    label.title = sourcePath;
    return label;
  }));
  elements.steamCheckStatuses.replaceChildren(...steamCheckStatuses.map(([value, labelText]) => {
    const label = document.createElement('label');
    const count = wallpapers.filter((wallpaper) => steamStatusKey(wallpaper) === value).length;
    label.innerHTML = `<input type="checkbox" value="${value}" ${defaultSteamCheckStatuses.has(value) ? 'checked' : ''} /> <span>${labelText} (${count})</span>`;
    return label;
  }));
  elements.steamCheckDelay.value = steamCheckDelaySeconds;
  updateSteamCheckSummary();
  applyLanguage();
}

function updateBulkBar() {
  if (!ensureBulkBar()) return;
  const validIds = new Set(wallpapers.map((wallpaper) => wallpaper.id));
  [...selectedWallpaperIds].forEach((id) => { if (!validIds.has(id)) selectedWallpaperIds.delete(id); });
  const count = selectedWallpaperIds.size;
  const allVisibleSelected = visibleWallpaperIds.length > 0 && visibleWallpaperIds.every((id) => selectedWallpaperIds.has(id));
  elements.bulkBar.hidden = count === 0 && visibleWallpaperIds.length === 0;
  elements.bulkCount.textContent = `已选择 ${count} 个`;
  elements.selectVisible.textContent = allVisibleSelected ? '全不选' : '全选';
  elements.selectVisible.disabled = visibleWallpaperIds.length === 0;
  elements.bulkMove.disabled = count === 0;
  elements.bulkAddCollection.disabled = count === 0 || !elements.bulkCollection?.options.length;
  localizeDom(elements.bulkBar);
}

async function addSelectedToCollection() {
  if (!ensureBulkBar()) return;
  const selected = getSelectedWallpapers();
  const collectionId = elements.bulkCollection.value;
  if (!selected.length || !collectionId) return;
  try {
    const grouped = Object.entries(selected.reduce((acc, wallpaper) => {
      (acc[wallpaper.rootPath] ||= []).push(wallpaper);
      return acc;
    }, {}));
    for (const [sourcePath, items] of grouped) {
      if (collectionId === APPLICATION_FILTER) {
        await api.addManyToApplications({ rootPath: sourcePath, folderPaths: items.map((wallpaper) => wallpaper.folderPath) });
      } else {
        await api.addManyToCollection({ rootPath: sourcePath, collectionId, folderPaths: items.map((wallpaper) => wallpaper.folderPath) });
      }
    }
    selectedWallpaperIds.clear();
    await refresh();
  } catch (error) {
    alert(`无法添加所选壁纸：${error.message}`);
  }
}

async function moveSelectedWallpapers() {
  const selected = getSelectedWallpapers();
  if (!selected.length) return;
  const grouped = Object.entries(selected.reduce((acc, wallpaper) => {
    (acc[wallpaper.rootPath] ||= []).push(wallpaper);
    return acc;
  }, {}));
  const moveSummary = grouped.length === 1
    ? `确定要移动“${folderLabel(grouped[0][0])}”内的 ${grouped[0][1].length} 个壁纸文件夹吗？`
    : `将移动以下来源的壁纸文件夹：\n\n${grouped.map(([sourcePath, items]) => `- ${folderLabel(sourcePath)}：${items.length} 个`).join('\n')}\n\n确定继续吗？`;
  if (!confirm(moveSummary)) return;
  try {
    let canceled = false;
    for (const [sourcePath, items] of grouped) {
      const result = await api.moveMany({ rootPath: sourcePath, folderPaths: items.map((wallpaper) => wallpaper.folderPath) });
      if (result?.canceled) canceled = true;
    }
    if (!canceled) selectedWallpaperIds.clear();
    await refresh();
  } catch (error) {
    alert(`无法移动所选壁纸：${error.message}`);
  }
}

async function refresh() {
  if (!rootPaths.length) return chooseFolder();
  const scrollTop = window.scrollY;
  elements.refresh.disabled = true;
  showMessage('正在读取本地壁纸…');
  try {
    [wallpapers, collections] = await Promise.all([api.scan(rootPaths), loadCollectionsForRoots()]);
    wallpapers = normalizeWallpaperCollections(wallpapers);
    loadSteamStatusesForWallpapers();
    renderCollectionFilter();
    renderSourceFilters();
    renderWallpapers();
    showMessage(`共找到 ${wallpapers.length} 个本地壁纸`);
  } catch (error) {
    elements.grid.replaceChildren(); elements.grid.hidden = true; elements.empty.hidden = false;
    showMessage(`无法读取该目录：${error.message}`);
  } finally { elements.refresh.disabled = false; }
  requestAnimationFrame(() => window.scrollTo({ top: scrollTop }));
}

async function checkSteamStatuses() {
  const byId = new Map(wallpapers.map((wallpaper) => [wallpaper.id, wallpaper]));
  const selected = getSelectedWallpapers();
  const targets = selected.length
    ? selected
    : visibleWallpaperIds.map((id) => byId.get(id)).filter(Boolean);
  if (!targets.length) return;
  const delaySeconds = 10;
  const scopeText = selected.length ? '已选壁纸' : '当前列表';
  const expectedSeconds = Math.max(0, (targets.length - 1) * delaySeconds);
  if (!confirm(`将检测 ${scopeText}中的 ${targets.length} 个 Steam 页面。\n\n每次请求之间会休息 ${delaySeconds} 秒，预计至少 ${Math.ceil(expectedSeconds)} 秒。是否开始？`)) return;
  const previousLabel = elements.checkSteamStatus.textContent;
  elements.checkSteamStatus.disabled = true;
  elements.refresh.disabled = true;
  const stopProgress = api.onSteamCheckProgress?.((progress) => {
    if (!progress) return;
    if (progress.result?.folderPath) steamStatusByFolder.set(progress.result.folderPath, progress.result);
    showMessage(`正在检测 Steam 状态：${progress.checked} / ${progress.total}`);
    renderWallpapers();
  });
  try {
    showMessage(`正在检测 Steam 状态：0 / ${targets.length}`);
    const response = await api.checkSteamStatus({
      delayMs: delaySeconds * 1000,
      autoContentCheck: Boolean(customization.steamAutoContentCheck),
      items: targets.map((wallpaper) => ({ rootPath: wallpaper.rootPath, folderPath: wallpaper.folderPath }))
    });
    const results = Array.isArray(response) ? response : response.results || [];
    results.forEach((result) => {
      if (result.folderPath) steamStatusByFolder.set(result.folderPath, result);
    });
    renderWallpapers();
    const unavailable = results.filter((result) => result.status === 'unavailable').length;
    const available = results.filter((result) => result.status === 'available').length;
    const loginRequired = results.filter((result) => result.status === 'login-required').length;
    const contentCheck = results.filter((result) => result.status === 'content-check').length;
    const rateLimited = results.filter((result) => result.status === 'rate-limited').length;
    const failed = results.filter((result) => result.status === 'error').length;
    showMessage(`Steam 检测完成：可访问 ${available} 个，疑似下架 ${unavailable} 个，需要登录 ${loginRequired} 个，需要内容确认 ${contentCheck} 个，请求过快 ${rateLimited} 个，失败 ${failed} 个`);
  } catch (error) {
    showMessage(`Steam 检测失败：${error.message}`);
  } finally {
    if (stopProgress) stopProgress();
    elements.checkSteamStatus.disabled = false;
    elements.refresh.disabled = false;
    elements.checkSteamStatus.textContent = previousLabel;
  }
}

function openSteamCheckDialog() {
  if (!wallpapers.length) {
    showMessage('没有可检测的壁纸。');
    return;
  }
  renderSteamCheckDialog();
  elements.steamCheckDialog.showModal();
}

async function runSteamCheck(targets, delaySeconds = 10, useOfficialTitles = false) {
  if (!targets.length) return;
  const crawlDelaySeconds = normalizeDelaySeconds(delaySeconds);
  const byFolder = new Map(targets.map((wallpaper) => [wallpaper.folderPath, wallpaper]));
  const previousLabel = elements.checkSteamStatus.textContent;
  const checkId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const allResults = [];
  let completedBeforeBatch = 0;
  activeSteamCheckId = checkId;
  steamCheckInBackground = false;
  elements.checkSteamStatus.disabled = true;
  elements.refresh.disabled = true;
  elements.steamProgressCancel.disabled = false;
  elements.steamProgressMini.hidden = true;
  updateSteamProgress(0, targets.length);
  elements.steamProgressDialog.showModal();
  const stopProgress = api.onSteamCheckProgress?.((progress) => {
    if (!progress || progress.checkId !== checkId) return;
    if (progress.phase === 'start') {
      activeSteamCheckFolderPath = progress.folderPath || null;
    }
    if (progress.result?.folderPath) {
      rememberSteamStatus(byFolder.get(progress.result.folderPath), progress.result);
      saveSteamStatusCache().catch(() => {});
    }
    const currentName = progress.currentName || (progress.folderPath ? folderLabel(progress.folderPath) : '');
    const checked = Math.min(completedBeforeBatch + progress.checked, targets.length);
    showMessage(currentName
      ? `正在检测 Steam 状态：${checked} / ${targets.length}，当前：${currentName}`
      : `正在检测 Steam 状态：${checked} / ${targets.length}`);
    updateSteamProgress(checked, targets.length, currentName);
    renderWallpapers();
  });
  try {
    showMessage(`正在检测 Steam 状态：0 / ${targets.length}`);
    let remainingTargets = [...targets];
    let canceled = false;
    let stoppedAfterError = false;
    while (remainingTargets.length) {
      completedBeforeBatch = allResults.length;
      if (!steamCheckInBackground && !elements.steamProgressDialog.open) {
        elements.steamProgressDialog.showModal();
      }
      const response = await api.checkSteamStatus({
        checkId,
        delayMs: crawlDelaySeconds * 1000,
        autoContentCheck: Boolean(customization.steamAutoContentCheck),
        items: remainingTargets.map((wallpaper) => ({ rootPath: wallpaper.rootPath, folderPath: wallpaper.folderPath, name: wallpaper.name }))
      });
      const results = Array.isArray(response) ? response : response.results || [];
      canceled = Boolean(response?.canceled);
      results.forEach((result) => {
        if (result.folderPath) rememberSteamStatus(byFolder.get(result.folderPath), result);
      });
      allResults.push(...results);
      await saveSteamStatusCache();
      renderWallpapers();
      if (canceled) break;
      if (response?.stoppedForError) {
        if (!results.length) {
          stoppedAfterError = true;
          break;
        }
        const failedResult = results.find((result) => result.status === 'error');
        const failedWallpaper = failedResult ? byFolder.get(failedResult.folderPath) : null;
        const shouldContinue = await confirmContinueAfterSteamError(failedResult, failedWallpaper);
        if (!shouldContinue) {
          stoppedAfterError = true;
          break;
        }
        remainingTargets = remainingTargets.slice(results.length);
        updateSteamProgress(allResults.length, targets.length);
        continue;
      }
      break;
    }
    completedBeforeBatch = allResults.length;
    await saveSteamStatusCache();
    const titleUpdates = useOfficialTitles ? await applyOfficialTitles(allResults, byFolder) : { renamed: 0, failed: 0 };
    const { renamed, failed: renameFailed } = titleUpdates;
    if (renamed) {
      await refresh();
    }
    renderWallpapers();
    const unavailable = allResults.filter((result) => result.status === 'unavailable').length;
    const available = allResults.filter((result) => result.status === 'available').length;
    const loginRequired = allResults.filter((result) => result.status === 'login-required').length;
    const contentCheck = allResults.filter((result) => result.status === 'content-check').length;
    const rateLimited = allResults.filter((result) => result.status === 'rate-limited').length;
    const failed = allResults.filter((result) => result.status === 'error').length;
    const prefix = canceled ? 'Steam 检测已取消' : stoppedAfterError ? 'Steam 检测已停止' : 'Steam 检测完成';
    const summary = `${prefix}：已检测 ${allResults.length} / ${targets.length} 个，可访问 ${available} 个，疑似下架 ${unavailable} 个，需要登录 ${loginRequired} 个，需要内容确认 ${contentCheck} 个，请求过快 ${rateLimited} 个，失败 ${failed} 个，已更新标题 ${renamed} 个${renameFailed ? `，标题更新失败 ${renameFailed} 个` : ''}`;
    showMessage(summary);
    alert(summary);
  } catch (error) {
    showMessage(`Steam 检测失败：${error.message}`);
    alert(`Steam 检测失败：${error.message}`);
  } finally {
    if (stopProgress) stopProgress();
    activeSteamCheckId = null;
    steamCheckInBackground = false;
    activeSteamCheckFolderPath = null;
    if (elements.steamProgressDialog.open) elements.steamProgressDialog.close();
    elements.steamProgressMini.hidden = true;
    elements.checkSteamStatus.disabled = false;
    elements.refresh.disabled = false;
    elements.checkSteamStatus.textContent = previousLabel;
    renderWallpapers();
  }
}

async function toggleFavorite(wallpaper, button) {
  const nextFavorite = !wallpaper.favorite;
  button.classList.toggle('is-favorite', nextFavorite);
  button.classList.remove('heart-burst');
  void button.offsetWidth;
  button.classList.add('heart-burst');
  try { await api.toggleFavorite({ rootPath: wallpaper.rootPath, folderPath: wallpaper.folderPath }); setTimeout(refresh, 320); }
  catch (error) { alert(`无法更新喜欢状态：${error.message}`); }
}

function renderCollectionDialog() {
  elements.collectionWallpaperName.textContent = `将“${collectionWallpaper.name}”加入一个或多个收藏夹。`;
  const applicationOption = document.createElement('label');
  applicationOption.className = 'collection-option';
  const applicationCheckbox = document.createElement('input');
  applicationCheckbox.type = 'checkbox';
  applicationCheckbox.checked = Boolean(collectionWallpaper.inApplicationShelf);
  applicationCheckbox.onchange = async () => {
    try {
      await api.toggleApplication({ rootPath: collectionWallpaper.rootPath, folderPath: collectionWallpaper.folderPath });
      await refresh();
      collectionWallpaper = wallpapers.find((item) => item.folderPath === collectionWallpaper.folderPath);
      if (collectionWallpaper) renderCollectionDialog();
    } catch (error) {
      applicationCheckbox.checked = !applicationCheckbox.checked;
      alert(`无法更新应用：${error.message}`);
    }
  };
  applicationOption.append(applicationCheckbox, document.createTextNode(APPLICATION_LABEL));
  elements.collectionList.replaceChildren(applicationOption, ...collections.map((collection) => {
    const label = document.createElement('label'); label.className = 'collection-option';
    const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = collectionWallpaper.collectionIds.includes(collection.id);
    checkbox.onchange = async () => {
      try { await api.toggleCollection({ rootPath: collectionWallpaper.rootPath, folderPath: collectionWallpaper.folderPath, collectionId: collection.id }); await refresh(); collectionWallpaper = wallpapers.find((item) => item.folderPath === collectionWallpaper.folderPath); }
      catch (error) { checkbox.checked = !checkbox.checked; alert(`无法更新收藏夹：${error.message}`); }
    };
    label.append(checkbox, document.createTextNode(collection.name)); return label;
  }));
  if (!collections.length) {
    const hint = document.createElement('p');
    hint.className = 'collection-hint';
    hint.textContent = '还没有普通收藏夹，可以先加入“应用”，或在下方新建一个收藏夹。';
    elements.collectionList.append(hint);
  }
  applyLanguage();
}

async function chooseApplicationProgram(wallpaper) {
  try {
    const programPath = await api.chooseApplicationProgram({ rootPath: wallpaper.rootPath, folderPath: wallpaper.folderPath });
    if (!programPath) return;
    await refresh();
  } catch (error) {
    alert(`无法指定程序：${error.message}`);
  }
}

async function launchApplicationProgram(wallpaper) {
  try {
    await api.launchApplicationProgram(wallpaper.applicationPath);
  } catch (error) {
    alert(`无法启动：${error.message}`);
  }
}

async function openApplicationProgramFolder(wallpaper) {
  try {
    await api.openApplicationProgramFolder(wallpaper.applicationPath);
  } catch (error) {
    alert(`无法打开程序文件夹：${error.message}`);
  }
}

function renderManageCollections() {
  elements.manageList.replaceChildren(...collections.map((collection) => {
    const item = document.createElement('div'); item.className = 'collection-option'; item.innerHTML = `<span>${escapeHtml(collection.name)} · ${collection.wallpaperIds.length} 张壁纸${collection.blurPreviews ? ' · 模糊预览' : ''}</span><button type="button" class="delete-collection">删除</button>`; item.querySelector('button').onclick = async () => { if (confirm(`删除收藏夹“${collection.name}”？壁纸文件不会被删除。`)) { await api.deleteCollection({ collectionId: collection.id }); await refresh(); renderManageCollections(); } }; return item;
  }));
  if (!collections.length) elements.manageList.textContent = '还没有收藏夹。';
  applyLanguage();
}

function openCollectionDialog(wallpaper) { collectionWallpaper = wallpaper; elements.newCollectionInput.value = ''; renderCollectionDialog(); elements.collectionDialog.showModal(); }
async function createCollection() {
  const name = elements.newCollectionInput.value.trim(); if (!name) return;
  try {
    const collection = await api.createCollection({ rootPath, name });
    collections.push(collection); renderCollectionFilter(); elements.newCollectionInput.value = '';
    if (collectionWallpaper) { await api.toggleCollection({ rootPath: collectionWallpaper.rootPath, folderPath: collectionWallpaper.folderPath, collectionId: collection.id }); await refresh(); collectionWallpaper = wallpapers.find((item) => item.folderPath === collectionWallpaper.folderPath); renderCollectionDialog(); }
  } catch (error) { alert(`无法新建收藏夹：${error.message}`); }
}
async function createManagedCollection() {
  const name = elements.manageInput.value.trim(); if (!name) return;
  try { await api.createCollection({ rootPath, name, blurPreviews: elements.manageBlur.checked }); elements.manageInput.value = ''; elements.manageBlur.checked = false; await refresh(); renderManageCollections(); }
  catch (error) { alert(`无法新建收藏夹：${error.message}`); }
}

async function chooseFolder() {
  const selected = await api.chooseRoot();
  if (!selected) return;
  setRootPaths(selected);
  await refresh();
}
async function removeRootPath(sourcePath) {
  if (!confirm(`移除“${folderLabel(sourcePath)}”这个文件夹来源？\n本地文件不会被删除；之后需要重新添加才会再次读取。`)) return;
  try {
    const updatedRoots = await api.removeRoot(sourcePath);
    setRootPaths(updatedRoots);
    selectedWallpaperIds.clear();
    if (rootPaths.length) {
      await refresh();
    } else {
      wallpapers = [];
      collections = await loadCollectionsForRoots();
      renderCollectionFilter();
      renderSourceFilters();
      renderWallpapers();
      elements.empty.hidden = false;
      showMessage('已移除所有文件夹来源，本地文件没有被删除');
    }
  } catch (error) {
    alert(`移除文件夹来源失败：${error.message}`);
  }
}
function openRename(wallpaper) { pendingWallpaper = wallpaper; elements.input.value = wallpaper.name; elements.dialog.showModal(); elements.input.select(); }
async function removeWallpaper(wallpaper) {
  if (!confirm(`确定删除“${wallpaper.name}”吗？\n这会永久删除整个本地壁纸文件夹及其中所有文件。`)) return;
  try { await api.remove({ rootPath: wallpaper.rootPath, folderPath: wallpaper.folderPath }); await refresh(); }
  catch (error) { alert(`删除失败：${error.message}`); }
}
elements.form.addEventListener('submit', async (event) => {
  if (event.submitter?.value !== 'confirm') return;
  event.preventDefault();
  try { await api.rename({ rootPath: pendingWallpaper.rootPath, folderPath: pendingWallpaper.folderPath, newName: elements.input.value }); elements.dialog.close(); await refresh(); }
  catch (error) { alert(`保存显示名称失败：${error.message}`); }
});
createBulkBar();
createSteamCheckDialog();
createSteamProgressDialog();
createSteamErrorDialog();
createSupportDialog();
elements.steamProgressCancel.onclick = cancelSteamCheck;
elements.steamProgressBackground.onclick = sendSteamCheckToBackground;
elements.steamProgressMini.onclick = showSteamProgressDialog;
elements.choose.onclick = chooseFolder; elements.emptyChoose.onclick = chooseFolder; elements.refresh.onclick = refresh;
elements.checkSteamStatus.onclick = openSteamCheckDialog;
elements.steamCheckForm.onchange = updateSteamCheckSummary;
elements.steamCheckDelay.oninput = () => {
  steamCheckDelaySeconds = normalizeDelaySeconds(elements.steamCheckDelay.value);
  updateSteamCheckSummary();
};
elements.steamCheckDelay.onblur = () => { elements.steamCheckDelay.value = normalizeDelaySeconds(elements.steamCheckDelay.value); };
elements.steamCheckForm.addEventListener('submit', async (event) => {
  if (event.submitter?.value !== 'confirm') return;
  event.preventDefault();
  const targets = getSteamDialogTargets();
  steamCheckDelaySeconds = normalizeDelaySeconds(elements.steamCheckDelay.value);
  const useOfficialTitles = elements.steamCheckRename.checked;
  elements.steamCheckDelay.value = steamCheckDelaySeconds;
  elements.steamCheckDialog.close();
  await runSteamCheck(targets, steamCheckDelaySeconds, useOfficialTitles);
});
elements.sortBy.onchange = renderWallpapers;
elements.collectionFilter.onchange = () => { renderWallpapers(); renderSidebar(); };
elements.layoutColumns.onchange = renderWallpapers;
elements.sideNav.onclick = (event) => { const button = event.target.closest('[data-filter]'); if (button) selectFilter(button.dataset.filter); };
elements.newCollection.onclick = () => { renderManageCollections(); elements.manageInput.value = ''; elements.manageDialog.showModal(); };
elements.createFromDialog.onclick = createCollection;
elements.manageCreate.onclick = createManagedCollection;
elements.applyBlur.onchange = renderWallpapers; elements.search.oninput = renderWallpapers;
elements.selectVisible.onclick = () => {
  const allVisibleSelected = visibleWallpaperIds.length > 0 && visibleWallpaperIds.every((id) => selectedWallpaperIds.has(id));
  visibleWallpaperIds.forEach((id) => {
    if (allVisibleSelected) selectedWallpaperIds.delete(id);
    else selectedWallpaperIds.add(id);
  });
  renderWallpapers();
};
elements.clearSelection.onclick = () => { selectedWallpaperIds.clear(); renderWallpapers(); };
elements.bulkAddCollection.onclick = addSelectedToCollection;
elements.bulkMove.onclick = moveSelectedWallpapers;
function applyCustomization() {
  const c = customization;
  document.documentElement.style.setProperty('--accent', c.theme || '#b6a8ff');
  document.documentElement.style.setProperty('--app-opacity', `${(c.opacity ?? 80) / 100}`);
  document.documentElement.style.setProperty('--app-font-size', `${c.fontSize || 16}px`);
  document.documentElement.style.setProperty('--app-background', c.background || '#101114');
  document.documentElement.style.setProperty('--steam-glow-color', c.steamGlowColor || '#ffffff');
  document.documentElement.style.setProperty('--steam-glow-size', String(c.steamGlowSize || 1));
  document.body.style.backgroundImage = c.backgroundImagePath ? `linear-gradient(rgb(10 10 14 / .42), rgb(10 10 14 / .72)), url("${api.toFileUrl(c.backgroundImagePath)}")` : '';
  document.body.style.backgroundSize = 'cover';
  document.body.style.backgroundAttachment = 'fixed';
  if (c.fontPath) {
    const style = document.querySelector('#custom-font-style') || Object.assign(document.createElement('style'), { id: 'custom-font-style' });
    style.textContent = `@font-face{font-family:UserFont;src:url('${api.toFileUrl(c.fontPath)}')} body{font-family:UserFont,"Microsoft YaHei UI",sans-serif}`;
    document.head.append(style);
  }
  if (elements.language) elements.language.value = c.language || 'zh-CN';
  applyLanguage();
}
async function saveCustomization() { await api.saveCustomization(customization); applyCustomization(); }
function handleUpdateStatus(status) {
  if (!status) return;
  elements.updateStatus.textContent = status.message || '更新状态已变化';
  localizeDom(elements.updateStatus);
  elements.checkUpdate.disabled = status.state === 'checking' || status.state === 'downloading';
  elements.installUpdate.hidden = status.state !== 'downloaded';
}
elements.openSettings.onclick = async () => { customization = await api.getCustomization(); elements.language.value = customization.language || 'zh-CN'; elements.background.value = customization.background || '#101114'; elements.theme.value = customization.theme || '#b6a8ff'; elements.opacity.value = customization.opacity ?? 80; elements.fontSize.value = customization.fontSize || 16; elements.steamGlowColor.value = customization.steamGlowColor || '#ffffff'; elements.steamGlowSize.value = customization.steamGlowSize || 1; elements.steamAutoContentCheck.checked = Boolean(customization.steamAutoContentCheck); elements.backgroundLabel.textContent = customization.backgroundImagePath ? '已选择背景图片' : '未选择'; elements.bgmLabel.textContent = customization.bgmPath ? '已选择本地音频' : '未选择'; elements.fontLabel.textContent = customization.fontPath ? '已导入字体' : '未选择'; elements.settingsDialog.showModal(); applyLanguage(); };
[[elements.background, 'background'], [elements.theme, 'theme'], [elements.opacity, 'opacity'], [elements.fontSize, 'fontSize'], [elements.steamGlowColor, 'steamGlowColor'], [elements.steamGlowSize, 'steamGlowSize'], [elements.steamAutoContentCheck, 'steamAutoContentCheck'], [elements.language, 'language']].forEach(([input, key]) => input.oninput = () => { customization[key] = input.type === 'checkbox' ? input.checked : ['opacity', 'fontSize', 'steamGlowSize'].includes(key) ? Number(input.value) : input.value; saveCustomization(); });
elements.language.onchange = elements.language.oninput;
elements.chooseBgm.onclick = async () => { const file = await api.chooseMedia('audio'); if (file) { customization.bgmPath = file; bgm.src = api.toFileUrl(file); bgm.loop = true; await bgm.play().catch(() => {}); elements.bgmLabel.textContent = '已选择本地音频'; saveCustomization(); } };
elements.chooseBackground.onclick = async () => { const file = await api.chooseMedia('image'); if (file) { customization.backgroundImagePath = file; elements.backgroundLabel.textContent = '已选择背景图片'; saveCustomization(); } };
elements.chooseFont.onclick = async () => { const file = await api.chooseMedia('font'); if (file) { customization.fontPath = file; elements.fontLabel.textContent = '已导入字体'; saveCustomization(); } };
elements.checkUpdate.onclick = async () => {
  handleUpdateStatus({ state: 'checking', message: '正在检查更新...' });
  try { handleUpdateStatus(await api.checkUpdate()); }
  catch (error) { handleUpdateStatus({ state: 'error', message: `检查更新失败：${error.message}` }); }
};
elements.installUpdate.onclick = async () => api.installUpdate();
api.onUpdateStatus(handleUpdateStatus);
elements.stopBgm.onclick = () => bgm.pause();
elements.resetSettings.onclick = async () => { customization = {}; bgm.pause(); await saveCustomization(); elements.language.value = 'zh-CN'; elements.background.value = '#101114'; elements.theme.value = '#b6a8ff'; elements.opacity.value = 80; elements.fontSize.value = 16; elements.steamGlowColor.value = '#ffffff'; elements.steamGlowSize.value = 1; elements.steamAutoContentCheck.checked = false; elements.backgroundLabel.textContent = elements.bgmLabel.textContent = elements.fontLabel.textContent = '未选择'; applyLanguage(); };
function renderInlineMarkdown(text) {
  return text.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r/g, '').split('\n'); let html = ''; let list = null; let code = false; let codeLines = [];
  const closeList = () => { if (list) { html += `</${list}>`; list = null; } };
  for (const line of lines) {
    if (line.startsWith('```')) { if (code) { html += `<pre><code>${renderInlineMarkdown(codeLines.join('\n'))}</code></pre>`; codeLines = []; } code = !code; continue; }
    if (code) { codeLines.push(line); continue; }
    if (/^<img\b/i.test(line)) continue;
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const bullet = line.match(/^[-*]\s+(.+)$/); const numbered = line.match(/^\d+\.\s+(.+)$/);
    if (heading) { closeList(); html += `<h${heading[1].length}>${renderInlineMarkdown(heading[2])}</h${heading[1].length}>`; }
    else if (bullet || numbered) { const tag = numbered ? 'ol' : 'ul'; if (list && list !== tag) closeList(); if (!list) { html += `<${tag}>`; list = tag; } html += `<li>${renderInlineMarkdown((bullet || numbered)[1])}</li>`; }
    else if (!line.trim()) closeList();
    else { closeList(); html += `<p>${renderInlineMarkdown(line)}</p>`; }
  }
  closeList(); return html;
}
function renderUserGuideContent() {
  const markdown = isEnglish() ? ENGLISH_USER_GUIDE : userGuideSourceContent;
  elements.guideContent.innerHTML = markdownToHtml(markdown || '');
}
async function loadUserGuideState() {
  const state = await api.getUserGuideState?.();
  if (state) {
    userGuideSourceContent = state.content || '';
    renderUserGuideContent();
    userGuideLoaded = true;
    userGuideVersion = state.version || null;
    return state;
  }
  if (!userGuideLoaded) {
    userGuideSourceContent = await api.getUserGuide();
    renderUserGuideContent();
    userGuideLoaded = true;
  }
  return { shouldShowOnStartup: true };
}
async function openUserGuide({ startup = false } = {}) {
  const state = await loadUserGuideState();
  if (startup && !state.shouldShowOnStartup) return;
  renderUserGuideContent();
  elements.guideDontShow.checked = !state.shouldShowOnStartup;
  elements.userGuideDialog.showModal();
  applyLanguage();
}
elements.openUserGuide.onclick = () => openUserGuide();
elements.userGuideDialog.addEventListener('close', async () => {
  if (!api.setUserGuideStartupVisible || !userGuideVersion) return;
  await api.setUserGuideStartupVisible(!elements.guideDontShow.checked).catch(() => {});
});
[elements.dialog, elements.collectionDialog, elements.manageDialog, elements.settingsDialog, elements.userGuideDialog, elements.steamCheckDialog, elements.supportDialog].forEach((dialog) => {
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
});
(async () => {
  customization = await api.getCustomization();
  Object.assign(steamStatusCache, await api.getSteamStatusCache?.() || {});
  applyCustomization();
  if (customization.bgmPath) { bgm.src = api.toFileUrl(customization.bgmPath); bgm.loop = true; }
  setRootPaths(await api.getRoot());
  if (rootPaths.length) { await refresh(); } else { elements.empty.hidden = false; }
  await openUserGuide({ startup: true });
})();
