# WayStage

**Give your game a clear creative direction, and keep the decisions behind it.**

WayStage is a local game design workbench for game directors and project leads. Capture the ideas behind a game, connect features to creative promises, rank competing goals, and keep track of what the team decides.

![WayStage game design workbench](docs/workbench.png)

## From workshop to working design

- **Learn the workshop.** Open Category guide for definitions, examples, and guidance on ranking and setting ideas aside.
- **Keep several games in view.** Create a project for each game and switch between independent boards.
- **Organize the design.** Color-coded category panels group compact cards under collapsible headers. Switch between Board and List layouts.
- **Make priorities explicit.** Rank cards, preserve ties, and find unranked ideas.
- **Clarify and connect ideas.** Add definitions and discussion notes, split broad cards, group cards into stacks, and link supporting features to Creative Promises.
- **Trace the design.** Design links shows the cards and open concerns connected to a selected promise.
- **Remember scope decisions.** Record conflicts, mixed messages, and promise reviews. Move deferred ideas into Cornfield with a reason, or explore vague concepts in Foggy Notions.
- **Keep a portable copy.** Export the current board as JSON or Markdown, including relationships and activity.

[Open WayStage](https://boredpolymath.github.io/WayStage/)

## Start a workshop

1. Open [WayStage on GitHub Pages](https://boredpolymath.github.io/WayStage/) in a current browser.
2. For a local copy, download and extract the repository ZIP, then open **index.html**. Keep **styles.css**, **app-data.js**, **install.js**, and **waystage-icons/** alongside it.
3. Select **Sign in to edit** in the hero and set up the first lead account.
4. Choose **Game Director**, **Project Lead**, or both roles.
5. Use **New project** to start a board.

On first launch, WayStage shows **No projects yet**. Select **Open sample workspace** to browse Tidewatch. Select **Close sample workspace** to return to the start screen or switch to another saved project. Opening the sample while signed in, or signing in while it’s open, saves Tidewatch as a project in this browser. You can reopen a saved Tidewatch project with its edits.

The app opens directly from a local file. Running it requires a browser with local storage and Web Crypto support for local files. The HTML structure and main JavaScript application logic are in **index.html**. **app-data.js** validates stored boards and imported backups. The shared desktop and mobile stylesheet is **styles.css**, with media queries adapting the layout to the viewport.

Once a project is open, use **Category guide** in the desktop sidebar or **Guide** in the mobile bottom navigation. It explains the eight starting categories, Foggy Notions, Cornfield, and ranking, and is available before sign-in.

## Run the design review

Start with the Creative Promises that describe the experience your game should deliver. Add required and desired features, then connect them to those promises. Use **Design links** to inspect what supports a promise and where a conflict needs attention.

Use the **Edit** button beside Categories to add, rename, reorder, archive, or restore a category. Open a card to edit or delete it. The project dropdown includes confirmed project deletion, and Activity entries can be deleted individually.

## Find your way around

### Desktop

The centered WayStage wordmark sits above the workspace. Backup, Export, and the signed-in account control are on the right. The sidebar holds the project dropdown, New project, workshop views, and category links.

Board view groups cards into two columns of category panels when space allows. Each panel has a category header and matching card count. Select its header to collapse or expand its nested cards. List view shows compact rows. The layout choice is remembered in the browser.

Search matches card titles. **All statuses** narrows All cards to Active, Foggy Notions, or Cornfield. Category navigation and project switching clear the current search and status selection. The overview counters open Unranked, Open conflicts, Foggy Notions, and Cornfield.

### Mobile

The WayStage mark, Backup, and Export share a fixed header. A floating bottom bar opens **Board**, **Design links**, **Reviews**, **Activity**, and **Guide**. The active view is highlighted. Board corresponds to the desktop All cards view.

The project controls and content scroll between the header and bottom bar. The app contains the scroll region to keep both bars in place at the top and bottom boundaries. The bars include spacing for device safe areas.

Use the **Categories** dropdown to select a category or a set-aside destination without horizontal scrolling. Signed-in leads can use **Edit** beside its heading to manage categories in a dialog. Search and status controls sit above the Board/List toggle, which aligns to the right. The signed-in account control uses an initial to save space.

![WayStage mobile category dropdown and floating bottom navigation](docs/mobile-navigation.png)

## Maintain a project

- Select a project in the dropdown to switch boards. A new project starts with the eight default categories and an empty board.
- Open a card to edit its title, description, category, status, rank, definition, discussion notes, stack, and promise links. Card deletion has a confirmation showing affected references and records.
- Use **Edit** beside Categories to add, rename, reorder, archive, or restore categories. Renaming updates assigned cards and preserves the category color.
- In **Design links**, choose a Creative Promise to inspect supporting cards, related open concerns, and the latest review.
- Delete an individual Activity entry with its row’s Delete button. Confirming removes the log entry while preserving the recorded board change.
- Choose **Delete project…** in the project dropdown to remove the selected board after confirmation. Deleting the final project returns to the empty screen, where you can create a project or open the sample workspace.

Card, project, and Activity deletion are permanent within the current workspace. Export a project before deleting information you may want to revisit.

## Local ownership

All lead accounts in the same browser profile maintain one shared workspace. Signed-out visitors can browse it read-only. A signed-in lead can add another lead account through the account dialog. Activity records the lead responsible for a change.

Projects and account records live in this browser’s storage. Browser profiles and computers have separate copies. Clearing site data can remove those records, and moving or renaming the HTML file may change which saved data the browser exposes. Export important boards before moving the app or clearing browser data.

Local account passwords use salted PBKDF2 verification. Account sessions are stored per tab. Local sign-in provides an editing gate and attribution within the application. The workspace is unencrypted and readable by someone with access to the browser profile or developer tools.

Export downloads the current project as JSON or Markdown. **Backup → Download workspace backup** captures all projects as JSON. A signed-in lead can restore a workspace backup or project JSON export through **Backup → Restore from JSON**. A preview lists the incoming projects before you confirm. Restoring adds new projects, with a restored suffix for existing names. Markdown is a readable reference format. Lead accounts and password verifiers stay in the source browser. Older account workspaces can be copied through **Account → Import previous projects** when available. Projects with differing edits are imported as separate copies.

Workspace saves check for changes made by another tab. If a conflict is reported, download a workspace backup before reloading to open the latest saved workspace. Failed saves remain marked as unsaved with Retry save and Download backup controls. Leaving the page prompts you when unsaved workspace changes remain.

## Project status

WayStage 0.2.0 is a browser-local release hosted on GitHub Pages. App files are downloaded over HTTPS. Projects and account records are stored in the browser. Cloud collaboration, automatic cross-device synchronization, and password recovery are future possibilities.

The hosted app includes a web app manifest and a service worker. After a successful online visit and cache installation, it can reopen and edit locally while offline. When the browser supports a direct install request, **Install WayStage** appears in the hero and opens the browser’s confirmation flow. **Installation help** explains browser-menu installation, Safari options, and opening the HTTPS app outside embedded previews. Local-file use opens the same application directly from disk.

An updated hosted version waits while old app tabs are open. Save or back up your work, close all WayStage tabs, then reopen to apply an available update. See [release notes and verification](docs/RELEASE.md).

Desktop is the primary workspace. Mobile layouts provide dropdown category navigation and fixed navigation bars. Device-specific browser behavior should be checked on the devices you intend to use.

## Move from the local file to the hosted app

The file copy and hosted app have separate browser storage. Open the existing copy, choose Backup, and download a workspace backup. Open the hosted app, set up a local lead account, then restore that JSON file through Backup. Check the restored projects before removing the original copy.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md) to work on the app and run the browser checks. Report bugs or suggest improvements through [Issues](https://github.com/boredpolymath/WayStage/issues). Community participation follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Design

The staircase and checkpoint flag pair with the custom Tile Set wordmark. The [wordmark studies](design/waystage-wordmarks.html) and [identity studies](design/brand-concepts.html) are included as local HTML design references.

The workshop approach was inspired by Martin Evans’s [The Yard Sale](https://martindevans.me/game-design/2020/09/16/The-Yard-Sale/), which attributes the Big Board process to Zak McClendon. The current interface and WayStage identity were developed for this application.

## License

Copyright © 2026 Bored Polymath Studios. Released under the [MIT License](LICENSE).
