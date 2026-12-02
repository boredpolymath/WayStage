# Security policy

## Supported versions

Security fixes target the latest commit on the default branch. Earlier downloaded copies should be updated manually after a fix is published.

## Report a vulnerability

Use [GitHub’s private vulnerability reporting](https://github.com/boredpolymath/WayStage/security/advisories/new) when available. If that option is unavailable, use a contact channel on the [maintainer’s profile](https://github.com/boredpolymath) to request a private reporting method. Share reproduction steps, affected versions, and the expected impact through that private channel.

Keep passwords, project exports, and personal data out of public issue reports.

## Local application boundary

WayStage stores account password verifiers and project data in browser storage. Project data is unencrypted. Anyone with access to the browser profile or developer tools can inspect or modify it.

All local lead accounts share the same workspace. Signed-out visitors can read and export project data. Sessions use tab-specific session storage, and salted PBKDF2 password verifiers use local storage. Protect access to the operating-system account and browser profile. Password recovery is currently unavailable. Hosted app updates become active after old app tabs close. Downloaded file copies require manual updates.

Activity entries can be deleted by signed-in leads. The Activity view is a working project history whose entries can be removed through the app. Project exports contain the current history and may include names, discussions, and design decisions. Handle those files as project data.

Use a separate test browser profile when investigating storage or account behavior.

## Backups and hosted files

Workspace backups contain project content and activity, and omit lead accounts and password verifiers. The restore flow validates IDs, categories, references, ranks, dates, and status values before asking for confirmation.

GitHub Pages serves public application assets. Project saves stay in browser storage. The service worker caches the application shell for offline use. Treat local profiles and exported backup files as sensitive wherever the project requires it.
