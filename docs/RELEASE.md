# WayStage 0.2.0

Released December 2, 2026.

## Local game-design release

This release supports directors and project leads maintaining a shared workspace within one browser profile. It includes project boards, categories, promise links, ranking, concerns, reviews, activity, and responsive desktop and mobile navigation.

The hosted entry point is [WayStage on GitHub Pages](https://boredpolymath.github.io/WayStage/). A downloaded copy also opens directly from **index.html** with its supporting files.

## Release improvements

- Workspace JSON backup and validated restore, plus per-project JSON import.
- Restore previews, cancellation, separate restored project copies, and legacy field defaults.
- Visible unsaved state, retry, unload prompts, and recovery downloads for unreadable saved workspaces.
- Web Locks serialization of normal form writes where supported, alongside stale-workspace checks.
- Updated mobile navigation checks and automated release validation.
- HTTPS Pages deployment gated by checks, an install manifest, and a versioned offline application cache.

## Verification

Automated checks use Playwright Chromium with fresh browser contexts and sample data. They cover account setup, lead roles, project and card changes, relationship cleanup, category editing, activity deletion, export, backup/restore, rejected invalid imports, failed-save retry, corrupt-workspace recovery, mobile navigation, and viewport overflow.

The hosted verification command checks HTTPS loading, the manifest, service-worker control, offline reopening and editing, and mobile routing against the deployed URL.

Physical iOS and Android devices, Safari, Firefox, assistive-technology workflows, and the original 500-card performance targets require additional release qualification. The browser-local scope uses lead accounts and local files. The original workshop specification also described backend collaboration and synchronization that require a separate implementation.

## Moving existing work

Download a workspace backup from the previous file copy. Open the hosted app, create a local lead account, and restore that JSON backup. Validate the imported projects before deleting the original data. Lead passwords remain specific to their source browser environment.

## Updates

The service worker waits for existing app tabs to close before applying an update. Save or download a backup, close all WayStage tabs, and reopen. Project data remains in browser storage, subject to browser retention and user deletion.
