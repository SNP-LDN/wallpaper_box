# Wallpaper Box / 壁纸盒

[English](#english) | [中文](#中文)

<img src="assets/logo.png" alt="壁纸盒 / Wallpaper Box Logo" width="180" />

## English

Wallpaper Box is a lightweight desktop app for managing local Wallpaper Engine folders. It does not upload wallpaper files, and it does not require Wallpaper Engine to be running.

### Features

- Scans local wallpaper folders that contain `preview.jpg`, `preview.jpeg`, `preview.png`, or `preview.gif`.
- Supports search, sorting, layout columns, and source-folder filters.
- Supports favorites, collections, blurred collection previews, and bulk selection.
- Checks Steam Workshop availability and can update in-app display names using official Steam titles.
- Provides an Applications page where wallpapers can be linked to exe, bat, mp4, mp3, and other program or media files, then launched.
- Supports Chinese / English UI switching.
- Installer builds support in-app update checks, downloads, and restart-to-install.

### Usage

Run the following commands in the project directory:

```powershell
npm install
npm start
```

On first launch, select the Wallpaper Engine wallpaper root directory. A common location is:

```text
SteamLibrary\steamapps\workshop\content\431960
```

The app scans first-level subfolders and displays wallpapers that contain preview files. GIF previews remain animated. The selected directory is remembered; click **Refresh** to scan it again.

### Download Links

- [GitHub](https://github.com/SNP-LDN/wallpaper_box)
- [Baidu Netdisk](https://pan.baidu.com/s/5_e1z8bEEHWcTm48az00-PA)
- [Quark Cloud](https://pan.quark.cn/s/1c8894a8bc1a)

### Documentation

- [English User Guide](docs/USER_GUIDE.en-US.md)
- [English Changelog](docs/CHANGELOG.en-US.md)
- [中文使用手册](docs/USER_GUIDE.zh-CN.md)
- [中文更新日志](docs/CHANGELOG.zh-CN.md)

### Build and Package

Install the project dependencies before packaging:

```powershell
npm install
```

#### Installer Build (recommended for most users)

```powershell
npm run dist:installer
```

This creates `dist\wallpaper_box-version-setup.exe`. After installation, users get desktop and Start menu shortcuts with the Wallpaper Box logo.

#### Portable Build

```powershell
npm run dist:portable
```

This creates `dist-portable\wallpaper_box-version-portable.exe`. It runs without installation and is suitable for temporary use, testing, or carrying on a USB drive.

#### Default Build

```powershell
npm run dist
```

`npm run dist` builds only the installer by default. This avoids portable-build failures caused when Windows, OneDrive, or antivirus software locks `dist\win-unpacked`.

Installer builds support in-app update checks, downloads, and restart-to-install. Portable builds do not support in-app updates; users need to download the new `portable.exe` when a new version is released.

#### Fallback Update Source in China

The root-level `latest.json` can be uploaded to a Gitee repository as a fallback update source in China. The app reads:

```text
https://gitee.com/SNP-LDN/wallpaper_box/raw/master/latest.json
```

If the Gitee default branch is not `master`, update the fallback URL in the code to the correct Raw link.

---

## 中文

一个用于管理 Wallpaper Engine 本地壁纸文件夹的轻量桌面应用。它不会上传壁纸文件，也不需要开启 Wallpaper Engine。

### 主要功能

- 扫描包含 `preview.jpg`、`preview.jpeg`、`preview.png` 或 `preview.gif` 的本地壁纸文件夹。
- 支持搜索、排序、布局列数、来源文件夹筛选。
- 支持喜欢、收藏夹、收藏夹模糊预览和批量选择。
- 支持 Steam 创意工坊状态检测，并可用官方标题更新应用内显示名。
- 支持“应用”页，可为壁纸关联 exe、bat、mp4、mp3 等程序或媒体文件并启动。
- 支持中文 / English 双语界面。
- 安装版支持应用内检查、下载并重启安装更新。

### 使用

在本目录执行：

```powershell
npm install
npm start
```

首次打开时选择 Wallpaper Engine 的壁纸保存根目录。常见位置类似：

```text
SteamLibrary\steamapps\workshop\content\431960
```

应用会读取该目录下的一级文件夹，并展示其中存在预览文件的壁纸。GIF 会直接以动图形式显示。应用会记住上次选择的目录；点击“刷新”可重新扫描。

### 下载链接

- GitHub：https://github.com/SNP-LDN/wallpaper_box
- 百度网盘：https://pan.baidu.com/s/5_e1z8bEEHWcTm48az00-PA
- 夸克云：https://pan.quark.cn/s/1c8894a8bc1a

### 文档

- [使用手册](docs/USER_GUIDE.zh-CN.md)
- [更新日志](docs/CHANGELOG.zh-CN.md)
- [English guide](docs/USER_GUIDE.en-US.md)
- [English changelog](docs/CHANGELOG.en-US.md)

### 发布与封装

封装前先安装项目依赖：

```powershell
npm install
```

#### 安装版（推荐给普通用户）

```powershell
npm run dist:installer
```

生成 `dist\wallpaper_box-版本号-setup.exe`。用户运行后会经过安装步骤，并创建带壁纸盒 Logo 的桌面和开始菜单快捷方式。

#### 便携版（免安装）

```powershell
npm run dist:portable
```

生成 `dist-portable\wallpaper_box-版本号-portable.exe`。无需安装，下载后可直接双击运行，适合临时使用、测试或放入 U 盘。

#### 默认生成安装版

```powershell
npm run dist
```

`npm run dist` 默认只生成安装版，避免便携版打包时因为 Windows、OneDrive 或杀毒软件占用 `dist\win-unpacked` 导致失败。

安装版支持应用内检查、下载和重启安装更新。便携版不支持应用内更新；如果发布了新版便携版，用户需要重新下载新的 `portable.exe`。

#### 备用更新源

项目根目录中的 `latest.json` 可上传到 Gitee 仓库，用作备用更新通知源。程序会读取：

```text
https://gitee.com/SNP-LDN/wallpaper_box/raw/master/latest.json
```

如果 Gitee 默认分支不是 `master`，请把代码里的备用更新地址改成实际 Raw 链接。
