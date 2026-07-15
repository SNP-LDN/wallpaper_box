# Wallpaper Box User Guide

Language: [English](USER_GUIDE.en-US.md) | [中文](USER_GUIDE.zh-CN.md)

<img src="../assets/logo.png" alt="Wallpaper Box Logo" width="180" />

Wallpaper Box helps you browse and manage local Wallpaper Engine folders. It does not upload wallpaper files, and it does not require Wallpaper Engine to be running.

## What's New

- Added Chinese / English UI switching.
- Added the Applications tab. Wallpapers can be added to Applications and linked to exe, bat, media files, and more.
- Application cards can launch the linked file, open the wallpaper folder, choose another program, or open the program folder.
- Improved Steam checks for selected wallpapers inside collections, and made official-title updates more stable.
- Added compatibility recovery for collections, favorites, display names, and check caches saved by older builds or development builds.

## Getting Started

1. Open Wallpaper Box and click Add folder.
2. Choose the Wallpaper Engine save root. A common path looks like `SteamLibrary\steamapps\workshop\content\431960`.
3. Wallpaper Box reads first-level subfolders that contain `preview.jpg`, `preview.png`, or `preview.gif`, then displays them as cards. GIF previews stay animated.

The selected path is remembered and loaded next time. Use the source tag's “x” button to remove a folder source from Wallpaper Box without deleting local files; add it again later if needed.

## Browsing and Managing Wallpapers

- Use the top search field to filter by display name.
- Sort by modified time, folder size, or name.
- Choose automatic layout or 2-6 card columns.
- Use the heart button to mark or unmark Favorites.
- Use the bookmark button to add or remove a wallpaper from collections.
- Use the pencil button next to the name to edit the in-app display name; real folders and files are not renamed.
- Open opens the actual folder in File Explorer.
- Delete removes the entire local wallpaper folder and cannot be undone.

## Applications Tab

Applications is a special collection-like tab. After adding a wallpaper to Applications, you can link the card to a file such as exe, bat, mp4, or mp3.

- Before a program is chosen, the card shows Choose program and Open target folder.
- After a program is chosen, the card shows Launch, Open target folder, Choose program, and Open program folder.
- Launch opens the linked file.
- Open target folder opens the wallpaper folder.
- Open program folder opens the folder containing the linked file.

## Collections and Blurred Previews

Create collections from the collection manager or the New collection button.

- You can enable Blur previews in this collection when creating a collection.
- Apply collection blur is enabled by default.
- If a wallpaper belongs to any collection with blurred previews, it is blurred on the home view, favorites view, and collection view. Turn the switch off to temporarily view clear previews.
- Deleting a collection removes only the classification relationship; no wallpaper files are deleted.

## Steam Checks

- Check the current list, selected wallpapers, or all local wallpapers.
- Further filter checks by source folder and status.
- The minimum check interval is 10 seconds to reduce the chance of Steam rate limiting.
- When a Steam item is available, you can use its official title as the in-app display name.
- Check results are saved locally and shown again next time.

## Settings

Settings can save:

- Background color and image
- Theme color
- Window opacity
- Font size and imported font
- Local background music
- Automatic Steam content-prompt confirmation
- Card glow color and size during checks

All settings are stored locally. Use Reset defaults to clear personalization settings.

## Notes

- The app only recognizes first-level subfolders that contain `preview.jpg`, `preview.png`, `preview.jpeg`, or `preview.gif`.
- Display names, favorites, collections, and application links are Wallpaper Box records only. They are not written to Wallpaper Engine.
- Confirm before deleting. Delete removes every file in that wallpaper folder.

## Updates

- Installed builds support in-app update checks, downloads, and restart-to-install.
- Portable builds do not support in-app updates. Portable users should manually download a new portable build when a new version is released.
- Update prompts provide GitHub, Baidu Netdisk, and Quark Cloud download links.
