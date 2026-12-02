# WayStage

**Give your game a clear creative direction, and keep the decisions behind it.**

WayStage is a local game design workbench for game directors and project leads. Capture the ideas behind a game, connect features to creative promises, rank competing goals, and keep track of what the team decides.

![WayStage game design workbench](docs/workbench.png)

## From workshop to working design

- **Keep several games in view.** Create a project for each game and switch between independent boards.
- **Organize the design.** Color-coded category panels group compact cards under collapsible headers. Switch between Board and List layouts.
- **Make priorities explicit.** Rank cards, preserve ties, and find unranked ideas.
- **Clarify and connect ideas.** Add definitions and discussion notes, split broad cards, group cards into stacks, and link supporting features to Creative Promises.
- **Trace the design.** Design links shows the cards and open concerns connected to a selected promise.
- **Remember scope decisions.** Record conflicts, mixed messages, and promise reviews. Move deferred ideas into Cornfield with a reason, or explore vague concepts in Foggy Notions.
- **Keep a portable copy.** Export the current board as JSON or Markdown, including relationships and activity.

## Start a workshop

1. Download the repository ZIP using GitHub’s **Code → Download ZIP**, then extract it.
2. Open **index.html** in a current desktop browser. Keep the **waystage-icons** folder alongside it.
3. Select **Sign in to edit** in the hero and set up the first lead account.
4. Choose **Game Director**, **Project Lead**, or both roles.
5. Use **New project** to start a board, or explore the Tidewatch sample.

The app opens directly from a local file. Running it requires a browser with local storage and Web Crypto support for local files. The HTML structure, CSS styles, and JavaScript application logic are contained in **index.html**.

First-time users can open **Category guide** in the sidebar for definitions and examples of the eight starting categories, plus guidance on Foggy Notions, Cornfield, and ranking. The guide is available before sign-in.

## Run the design review

Start with the Creative Promises that describe the experience your game should deliver. Add required and desired features, then connect them to those promises. Use **Design links** to inspect what supports a promise and where a conflict needs attention.

Use the **Edit** button beside Categories to add, rename, reorder, archive, or restore a category. Open a card to edit or delete it. The project dropdown includes confirmed project deletion, and Activity entries can be deleted individually.

## Local ownership

All lead accounts in the same browser profile maintain one shared workspace. Signed-out visitors can browse it read-only. A signed-in lead can add another lead account through the account dialog. Activity records the lead responsible for a change.

Projects and account records live in this browser’s storage. Browser profiles and computers have separate copies. Clearing site data can remove those records, and moving or renaming the HTML file may change which saved data the browser exposes. Export important boards before moving the app or clearing browser data.

Local account passwords use salted PBKDF2 verification. The workspace itself is readable by someone with access to the browser’s storage or developer tools. Local sign-in provides an editing gate and attribution within the application. It does not provide encrypted project storage or server-enforced access control.

Export currently works per project. JSON and Markdown exports are reference and backup files, and general file import is a future enhancement. Older account workspaces can be copied through **Account → Import previous projects** when available.

## Project status

WayStage is an early, local browser application. Browser-based PWA installation, cloud collaboration, cross-device synchronization, and account recovery are future possibilities. The app makes no external network requests during normal use.

Desktop is the primary workspace. Responsive layouts support narrower windows.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md) to work on the app and run the browser checks. Report bugs or suggest improvements through [Issues](https://github.com/boredpolymath/WayStage/issues). Community participation follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Design

The staircase and checkpoint flag pair with the custom Tile Set wordmark. The [wordmark studies](design/waystage-wordmarks.html) and [identity studies](design/brand-concepts.html) are included as local HTML design references.

The workshop approach was inspired by Martin Evans’s [The Yard Sale](https://martindevans.me/game-design/2020/09/16/The-Yard-Sale/), which attributes the Big Board process to Zak McClendon. The current interface and WayStage identity were developed for this application.

## License

Copyright © 2026 Bored Polymath Studios. Released under the [MIT License](LICENSE).
