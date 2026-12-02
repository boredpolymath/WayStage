# Security policy

## Supported versions

Security fixes target the latest commit on the default branch. Earlier downloaded copies should be updated manually after a fix is published.

## Report a vulnerability

Use [GitHub’s private vulnerability reporting](https://github.com/boredpolymath/WayStage/security/advisories/new) when available. If that option is unavailable, use a contact channel on the [maintainer’s profile](https://github.com/boredpolymath) to request a private reporting method. Share reproduction steps, affected versions, and the expected impact through that private channel.

Keep passwords, project exports, and personal data out of public issue reports.

## Local application boundary

WayStage stores account password verifiers and project data in browser storage. Project data is unencrypted. Anyone with access to the browser profile or developer tools can inspect or modify it.

The local account interface controls normal editing workflows. It is not a substitute for operating-system account security or a backend authorization service. Password recovery and automatic security updates are currently unavailable.

Use a separate test browser profile when investigating storage or account behavior.
