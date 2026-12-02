# Contributing to WayStage

Help make design workshops easier to run and revisit.

## Propose a change

Search existing issues before opening a bug report or feature request. Explain the game-design workflow you want to improve and what a director or lead would do differently. For larger changes, open an issue before investing in an implementation.

## Work locally

Clone the repository and open **index.html** directly in your browser. Use a separate browser profile for testing so experiments stay separate from your own workshop.

The app uses **index.html** for HTML and inline JavaScript, **styles.css** for shared desktop and mobile styling, **app-data.js** for shared validation, and **install.js** for browser installation controls. Edit the existing media queries when changing responsive layouts. Keep asset references relative so it continues to work from disk. Keep categories, relationships, account behavior, and stored data compatible with older workspaces.

## Verify the change

Use Node.js 20 or later and install the development dependencies.

```sh
npm ci
npx playwright install chromium
npm test
```

The Playwright smoke checks open **index.html** through a file URL in a fresh browser context. The data-validation tests cover legacy boards and invalid backups. The release checks cover backup/restore, failed-save retry, unreadable-data recovery, and mobile navigation. The smoke checks cover local sign-in, lead roles, project and card changes, relationships, activity deletion, exports, and responsive layouts. Screenshots go to **test-results/**. Set **WAYSTAGE_BROWSER** to a Chromium executable path when using an existing installation.

Check the visible layout and keyboard access for any interface you change.

For mobile navigation, check the Categories dropdown, all five bottom-bar destinations, the active-page highlight, and the right-aligned Board/List toggle. Verify that the header and bottom bar remain visible at both scroll boundaries, in portrait and landscape. Check safe-area spacing and that the final content can scroll clear of the bottom bar. Browser emulation covers layout, and physical-device checks establish touch and browser overscroll behavior.

The app preserves storage keys from its earlier Big Board name so existing projects remain accessible. Keep those keys compatible when editing branding or navigation.

For storage changes, check older saved data and failed writes. Keep user-facing language focused on game design. Update the README, support instructions, and relevant screenshots when changing a workflow. Category guide definitions describe the starting categories, including projects whose leads later rename or archive them.

## Submit a pull request

Describe the user problem, the resulting behavior, and how you verified it. Include a screenshot for visible changes. Keep the pull request focused and disclose any storage migration. Follow the [Code of Conduct](CODE_OF_CONDUCT.md).

Contributions are provided under this repository’s MIT License.

## Build and deployment

Run `npm run build` to create **dist/**. The build copies only the application, stylesheet, data validator, icons, manifest, and service worker. It assigns the offline cache a content-derived version so releases can update consistently.

The Pages workflow runs the test suite on every pull request and main-branch push. A successful main-branch check publishes the built artifact through GitHub Pages. Pull requests run checks.

To verify an existing HTTPS deployment, run the hosted checks in a fresh browser context.

```sh
WAYSTAGE_URL=https://boredpolymath.github.io/WayStage/ npm run test:hosted
```

That check verifies HTTPS loading, styling, service-worker control, offline reopening and editing, and mobile routing. Its sample workspace stays in the isolated test browser.

Release verification details are in [docs/RELEASE.md](docs/RELEASE.md).
