# Changelog

Language: [English](CHANGELOG.en-US.md) | [中文](CHANGELOG.zh-CN.md)

## v2.1.0 - 2026-08-04

### Added

- Wallpaper scans now read `project.json` from each wallpaper folder and use a valid `title` as the in-app display title.
- If `project.json` is missing, invalid, or has no valid title, the original folder name is retained. User-defined display names still take precedence.

## v2.0.0 - 2026-07-15

- Added Chinese / English UI switching.
- Added the Applications tab. Wallpapers can be linked to programs or media files and launched from cards.
- Improved Steam checks for selected wallpapers, avoiding accidental filtering by source or status inside collections.
- Improved official Steam title updates so one failed title update does not interrupt the whole check.
- Added compatibility recovery for collections, favorites, display names, and check caches saved by older builds or development builds.

## v1.5.0 - 2026-07-05

### Added

- Added the Content confirmation Steam status for age or content-preference confirmation pages.
- Added Automatically confirm Steam content prompts in Settings. When enabled, the app attempts to confirm the `View Item` page and continue reading the real Workshop content.
- The check progress now shows the currently checked wallpaper name.
- Added Cancel check and Run in background to the progress dialog. Background checks can be reopened from the small bottom-right progress entry.
- Added animated block glow around the currently checked wallpaper card, with configurable color and size.

### Improved

- Steam links are now displayed as clean `sharedfiles/filedetails/?id=...` URLs; internal language parameters are hidden.
- Improved removed-item detection for Steam `There was a problem accessing the item` error pages.
- Improved Steam title extraction to avoid treating `Steam Community :: Error` as an official title.
- Added timeout and cancellation protection for automatic content confirmation.
- Cached Steam error titles are cleaned to reduce stale “available” states.
- Fixed checkbox alignment on the Settings page.

## v1.4.6 - 2026-07-03

### Added

- Added a “do not show on startup” option to the user-guide dialog.
- After updating to a new version, the user guide is shown again so users can review changes.

### Improved

- Added a “What's New” section at the top of the user guide.

## v1.4.5 - 2026-07-03

### Added

- The app checks for new versions on startup.
- Installed builds use GitHub update checks first; if that fails, the app tries the Gitee fallback source.
- Portable builds check the Gitee fallback source and prompt users to download manually when a new version is available.

### Improved

- Startup update checks do not show popups when no update is available.
- Update prompts are shown only when a new version is found.
- The Check updates button remains available in Settings.

## v1.4.3 - 2026-07-02

### Added

- Added Steam Workshop status checks using Workshop IDs from local folder names.
- Checks can target the current list, selected wallpapers, all local wallpapers, selected source folders, and selected statuses.
- Check status is saved locally and reused after reopening or refreshing the library.
- Check interval can be configured in the dialog, with a minimum of 10 seconds to reduce Steam rate limiting.
- Added a progress dialog and progress bar during checks.
- The app can read official Steam titles and optionally use them as in-app display names.

### Improved

- Split Login required and Rate limited from Possibly removed to reduce false positives.
- Check results are shown on cards with different colors.
- The local folder name remains the Workshop ID, so title updates do not break later checks.
- Cleaned up damaged old main-process prompts to avoid startup failures caused by encoding issues.

## v1.2.0 - 2026-07-01

### Added

- Added multiple wallpaper source folders, merged into one list.
- Added source-folder filtering.
- Collections became global, so wallpapers from different source folders can share one collection.

### Improved

- “Choose folder” was renamed to “Add folder” to better match multi-source behavior.
- Bulk move confirmations now summarize counts by source folder.
- Old per-directory collections are automatically migrated and merged by name.

## v1.1.3 - 2026-06-30

### Added

- Added `latest.json` for uploading to Gitee as a fallback update notification source in China.
- When GitHub auto update fails, or when portable users manually check updates, the app tries the Gitee fallback source.

### Improved

- Fallback update prompts include GitHub, Baidu Netdisk, and Quark Cloud links.
- Update notes now include Gitee `latest.json` upload and raw-link instructions.

## v1.1.0 - 2026-06-30

### Added

- Added multi-select on wallpaper cards.
- Added select all / select none for the current visible list.
- Added bulk add to collection.
- Added bulk move to another folder.
- Added startup update checks and in-app download/restart installation for installed builds.

### Fixed

- Prevented moving wallpapers into the current library root.
- Prevented moving wallpapers into selected wallpaper folders.
- Added cross-drive folder moving support.

## v1.0.0 - Initial Release

- Select a local Wallpaper folder and scan wallpapers.
- Preview, search, sort, open, and delete wallpaper folders.
- Edit in-app display names.
- Favorite wallpapers and create collections.
- Collection blur and basic personalization settings.
