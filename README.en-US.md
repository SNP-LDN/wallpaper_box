# Wallpaper Box

Language: [English](README.en-US.md) | [中文](README.zh-CN.md)

<img src="assets/logo.png" alt="Wallpaper Box Logo" width="180" />

Wallpaper Box is a lightweight desktop app for managing local Wallpaper Engine folders. It does not upload wallpaper files, and it does not require Wallpaper Engine to be running.

## Features

- Scans local wallpaper folders that contain `preview.jpg`, `preview.jpeg`, `preview.png`, or `preview.gif`.
- Supports search, sorting, layout columns, and source-folder filters.
- Supports favorites, collections, collection blur, and bulk selection.
- Checks Steam Workshop availability and can update in-app display names from official Steam titles.
- Adds an Applications tab where wallpapers can be linked to exe, bat, mp4, mp3, and other files, then launched from a card.
- Supports Chinese / English UI switching.
- Installed builds support in-app update checks, downloads, and restart-to-install.

## Usage

Run these commands in the project folder:

```powershell
npm install
npm start
```

On first launch, choose the Wallpaper Engine save root. A common location looks like:

```text
SteamLibrary\steamapps\workshop\content\431960
```

The app scans first-level subfolders and shows wallpapers that contain preview files. GIF previews remain animated. The chosen folder is remembered; use Refresh to scan again.

## Download Links

- GitHub: https://github.com/SNP-LDN/wallpaper_box
- Baidu Netdisk: https://pan.baidu.com/s/5_e1z8bEEHWcTm48az00-PA
- Quark Cloud: https://pan.quark.cn/s/1c8894a8bc1a

## Documentation

- [User Guide](USER_GUIDE.en-US.md)
- [Changelog](CHANGELOG.en-US.md)
- [中文使用手册](USER_GUIDE.zh-CN.md)
- [中文更新日志](CHANGELOG.zh-CN.md)

## Build and Package

Install dependencies before packaging:

```powershell
npm install
```

### Installer Build (recommended for most users)

```powershell
npm run dist:installer
```

This creates `dist\wallpaper_box-version-setup.exe`. Users install it normally and get desktop/start-menu shortcuts with the Wallpaper Box icon.

### Portable Build

```powershell
npm run dist:portable
```

This creates `dist-portable\wallpaper_box-version-portable.exe`. It can be launched directly without installation and is useful for temporary use, testing, or USB drives.

### Default Build

```powershell
npm run dist
```

`npm run dist` builds only the installer by default, avoiding portable-build failures caused by Windows, OneDrive, or antivirus locks on `dist\win-unpacked`.

Installed builds support in-app update checks, downloads, and restart-to-install. Portable builds do not support in-app updates; portable users should download a new `portable.exe` when a new version is released.

### Fallback Update Source in China

The root-level `latest.json` can be uploaded to Gitee as a fallback update source. The app reads:

```text
https://gitee.com/SNP-LDN/wallpaper_box/raw/master/latest.json
```

If the Gitee default branch is not `master`, update the fallback URL in code to the correct raw link.
