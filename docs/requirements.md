# Cities: Skylines Fansite — Requirements

Requirements for the first version of the fansite described in [vision.md](vision.md).

The first version is one static book. A newcomer can read it from the cover through the opening chapters and explain the game. A fan can open the table of contents and land on mods, download links, or cheats. Chapter text is in the prerendered HTML. Vue supplies the reading interactions after hydration.

## 1. Decisions for this version

These settle the open points in the vision so the first version can be built.

| Topic | Decision |
| --- | --- |
| Language | English. |
| Scope of the book | One site for the series. Cities: Skylines (2015) leads the story. Cities: Skylines II (2023) is a full part of the same book, in the comparison, editions, download, mods, and cheats chapters. |
| Address | One page at `/`. Each chapter is a section with a stable fragment id. |
| Pictures | The layout has figure slots. The first version is complete with type, tables, and layout alone. A picture is added only with a credit and a permitted source (a screenshot the project owns, a press asset used within its terms, or a link to an official page). |
| Prices | Store links are required. Prices are omitted. |
| Stack | Vue 3, Vite, and a static prerender (`vite-ssg` or an equivalent). |

## 2. Readers

| Reader | The book must let them… |
| --- | --- |
| Newcomer | Learn the genre, the fantasy, the first hour, and which game to buy, without already knowing city-builder vocabulary. |
| Fan | Reach download links, mods, and cheats from the table of contents, with the game and platform named on every entry. |

Both readers use the same page. There is no login and no separate fan mode.

## 3. The book

The page contains these chapters, in this order. The fragment is the deep link.

| # | Chapter | Fragment | Job in the book |
| --- | --- | --- | --- |
| 1 | Cover and table of contents | `#cover` | Title the book, state that it is fan-made, and list every chapter. |
| 2 | What Cities: Skylines is | `#what-it-is` | Explain the game to someone who has never heard of it. |
| 3 | Your first hour | `#first-hour` | Describe what the player actually does, in plain language. |
| 4 | The two games, compared | `#the-two-games` | Set Cities: Skylines and Cities: Skylines II side by side. |
| 5 | Editions and expansions | `#editions` | Catalog editions and major expansions, with store links. |
| 6 | Download and store links | `#download` | Point to official stores and say where a buyer should start. |
| 7 | Mods | `#mods` | Explain modding and list a short curated set. |
| 8 | Cheats and commands | `#cheats` | Separate built-in options, console commands, and mods. |
| 9 | Tips when a city starts to fail | `#tips` | Orient the reader on budget, traffic, and services. |
| 10 | Colophon | `#colophon` | Disclaimer, image rule, and credits. |

### 3.1 Cover and table of contents

- The title uses the official name **Cities: Skylines**.
- The cover names Colossal Order as developer and Paradox Interactive as publisher.
- A one-line disclaimer is visible on the cover: the site is fan-made and is not affiliated with Colossal Order or Paradox Interactive.
- The table of contents lists all ten chapters in order. Each item is a link to that chapter’s fragment.
- The contents describe the book in a sentence: a guide for a first encounter and a reference for players.

### 3.2 What Cities: Skylines is

The chapter states:

- It is a city builder about zoning, roads, services, budget, and the life of a place the player designs.
- The fantasy: start with land, lay roads, zone homes and jobs, keep people moving, and watch a skyline appear.
- What players love: traffic as a puzzle, mods, the look of a custom city, and the long game of adding another district.
- What it asks: time, patience, and an interest in systems. The first evening is approachable; the game is a deep simulation.

The first time the chapter uses **zone**, **service**, **budget**, **traffic**, **mod**, **expansion**, or **Workshop**, it gives a one-line plain-language meaning.

### 3.3 Your first hour

The chapter walks through the opening session in second person (“you place a road”), in order:

1. Starting a city on an empty map.
2. Laying the first roads.
3. Zoning homes and jobs.
4. Adding the first services.
5. Watching people arrive and traffic begin.
6. What “doing well” looks like at the end of that hour.

Each step that introduces a control or a word from §3.2 explains it in the sentence where it appears. The chapter names which game the walkthrough describes (Cities: Skylines, 2015).

### 3.4 The two games, compared

A comparison covers both games on every row:

| Row | What the cell says |
| --- | --- |
| Fantasy | What the player is promised. |
| Platforms | Where it can be played, as verified for this edition. |
| Mod support | Steam Workshop for the first game. Paradox Mods for the sequel. |
| Who should start here | A direct recommendation for a newcomer and for a returning player. |
| Reputation | A short snapshot of how the game is regarded, with the date the snapshot describes. |

The chapter keeps the two products distinct. It never uses “Cities: Skylines” to mean the sequel.

### 3.5 Editions and expansions

Each edition and each major expansion is one catalog entry:

- Name
- Which game it belongs to
- What it adds
- Who it is for
- Link to the official store page
- Date the entry was last checked

The catalog is limited to official editions and expansions. The chapter states that the site describes them and that purchase happens on the store page.

### 3.6 Download and store links

For each game, the chapter links to every official store that currently sells it among:

- Steam
- Paradox
- The console stores that sell that game on the date the chapter was checked

Each link records the game, the platform, the seller, the URL, and the date last checked.

The chapter explains, for a buyer:

- The difference between PC and console for mods.
- What “Workshop” means on PC for the first game, and where mods for the sequel live.

A short recommendation titled as opinion answers “if you only buy one thing first.” The word **Opinion** is visible on that block.

### 3.7 Mods

The chapter explains:

- What a mod is.
- Where mods live: Steam Workshop for Cities: Skylines, Paradox Mods for Cities: Skylines II.
- How to install a mod, at a high level, for each of those two platforms.

The curated list groups entries by purpose: **traffic**, **graphics**, and **gameplay**. Each entry has:

- Name
- Game
- Purpose
- One-paragraph summary
- Outbound link to the mod’s official or author page
- Date last checked

A purpose with no curated pick still appears, with a sentence that this edition has no pick yet. The chapter hosts no mod files.

### 3.8 Cheats and commands

The chapter is divided into three groups, in this order:

1. **Built-in options and milestones** — features the game already provides.
2. **Developer and console commands** — commands the player enters.
3. **Mods** — mods that change money, unlocks, or the simulation, linking back to the mods chapter or to the mod’s own page.

Every entry names:

- The label players know it by
- The game
- The platform
- The group above
- The command, quoted, or a description of the built-in option
- The effect
- A note that commands and cheat mods can affect achievements and saves
- Date last checked

When a group has no entries for a game, the chapter says so for that game. Commands are reference quotations. The chapter includes a warning before the first command.

### 3.9 Tips when a city starts to fail

Three sections, in this order: **budget**, **traffic**, **services**. Each section:

- Names a common way that system fails.
- Gives one orientation the player can try.
- Stays short enough to read as a single sitting’s help.

The chapter ends with links to further reading: an official wiki and official patch notes, each with the date last checked.

### 3.10 Colophon

The colophon includes:

- A statement that the site is fan-made and is not affiliated with, endorsed by, or speaking for Colossal Order or Paradox Interactive.
- The image rule: own screenshots, press assets within their terms, or links to official pages.
- Credits for every image in the build. When the build has no images, the colophon says so.
- The date of this edition of the book.

## 4. Reading experience

| ID | Requirement |
| --- | --- |
| FR-1 | All ten chapters render on `/` in the order in §3. |
| FR-2 | On a wide viewport, the table of contents stays visible while the reader scrolls. |
| FR-3 | On a narrow viewport, the chapter uses the full reading width, and the table of contents opens from one control. While the reader is in a chapter, the contents do not cover the text. |
| FR-4 | The table of contents marks the chapter currently in view. |
| FR-5 | Choosing a chapter in the contents moves the view to that chapter and sets the URL fragment to that chapter’s id. |
| FR-6 | Opening `/` with a known chapter fragment shows that chapter. This works from the prerendered HTML. |
| FR-7 | Each chapter has a visible heading, a beginning, and an end, so the reader can tell where one chapter stops and the next starts. |
| FR-8 | Asides, comparisons, and catalogs that are long use expandable blocks or tables. The full text of an expandable block is present in the prerendered HTML. |
| FR-9 | A chapter change may use a short transition. When the reader prefers reduced motion, the view changes without that animation. |
| FR-10 | The page reads as a magazine feature: a single reading column, large body type, and clear space between chapters. |
| FR-11 | Body text is available in the HTML response, before Vue hydrates. |
| FR-12 | External store, wiki, patch-note, and mod links are real anchors to those URLs. |

## 5. Editorial rules

| ID | Requirement |
| --- | --- |
| ER-1 | The first game is named **Cities: Skylines**. The sequel is named **Cities: Skylines II**. |
| ER-2 | Teaching prose addresses the reader as “you.” Catalogs and reference entries use a neutral voice. |
| ER-3 | Any fact that can change — store URL, platform list, mod compatibility, command, patch, reputation — shows the date it was last checked, next to the fact or at the head of its section. |
| ER-4 | Opinion is labeled **Opinion**. |
| ER-5 | The curated lists are a selection for one sitting. Each chapter that points elsewhere includes the outbound link to the fuller source. |
| ER-6 | Game builds, DLC installers, and mod archives are absent from the repository and from the published site. Entries link to the official store or the author’s page. |
| ER-7 | Cracks, repacks, and unofficial redistributions of the game or of paid DLC are absent from the text and the links. |
| ER-8 | Factual claims about editions, stores, mods, and commands are checked against a primary source (Paradox, Steam, the console store, the Workshop or Paradox Mods page, or the in-game build) before publication. |

## 6. Content shape

Chapter prose lives in Markdown in the repository, or in TypeScript modules imported by the Vue app. Structured catalogs (editions, store links, mods, cheats) live in data the build compiles in. They are hand-edited.

A content change is a commit and a new static build. The running site never requests chapter text, catalogs, or mod listings from an API.

Volatile records share these fields:

| Record | Required fields |
| --- | --- |
| Edition or expansion | `name`, `game`, `summary`, `audience`, `storeUrl`, `checkedOn` |
| Store link | `game`, `platform`, `seller`, `url`, `checkedOn` |
| Mod | `name`, `game`, `purpose`, `summary`, `url`, `checkedOn` |
| Cheat or command | `name`, `game`, `platform`, `kind`, `entry`, `effect`, `checkedOn` |

`game` is `skylines` or `skylines-2`. `purpose` is `traffic`, `graphics`, or `gameplay`. `kind` is `built-in`, `command`, or `mod`. `checkedOn` is an ISO date (`YYYY-MM-DD`).

## 7. Technology

| ID | Requirement |
| --- | --- |
| TR-1 | The UI is Vue 3, built with Vite. |
| TR-2 | One layout wraps the book: cover, table of contents, chapter, colophon. |
| TR-3 | The production build prerenders `/` to HTML in `dist`. The ten chapter texts are in that HTML file. |
| TR-4 | Vue hydrates navigation, the current-chapter marker, expandable blocks, and transitions. It does not fetch content. |
| TR-5 | The published site has no account system, no comments, no ratings, no server-side saved progress, no CMS, and no admin panel. |
| TR-6 | The build needs no secret and no network call to assemble chapter content. |
| TR-7 | `dist` is the deploy artifact for a static host (GitHub Pages, Cloudflare Pages, Netlify, or a plain web server). |

## 8. Quality

| ID | Requirement |
| --- | --- |
| QR-1 | The book is usable on a phone-width browser and on a desktop-width browser. |
| QR-2 | The table of contents, chapter links, and expandable controls are reachable by keyboard, with a visible focus state. |
| QR-3 | Expandable controls expose expanded or collapsed state to assistive technology. |
| QR-4 | Headings follow the chapter order: one chapter title per chapter, in descending order without skipping a level inside a chapter. |
| QR-5 | Body text and background meet WCAG 2.2 AA contrast. |
| QR-6 | With JavaScript unavailable, the prerendered HTML still shows every chapter’s text in order. Motion and client-only polish may be absent. Expandable text remains reachable in that HTML. |
| QR-7 | The first view of `/` shows the cover and the start of the book without waiting on a content request. |

## 9. Out of scope

The first version excludes:

- A mod manager, map viewer, save editor, or any tool that reads or changes the game.
- Forums, profiles, uploads, ratings, comments, and leaderboards.
- A news feed or any patch-note text that updates itself.
- Search backed by a service. A later filter over the table of contents is a separate version.
- A native mobile application.
- Accounts, payments, key sales, and hosted game or mod files.
- An official partnership or any design that presents the site as a Colossal Order or Paradox product.

## 10. Acceptance

The first version is done when all of the following are true.

1. A static build of the Vue app produces `dist`, and the HTML for `/` contains the visible text of all ten chapters.
2. A reader who starts at `#cover` and reads through `#first-hour` can say what the game is, what they would do in the first hour, and that the 2015 game and the sequel are different products. `#the-two-games` supplies the comparison that supports the last of those.
3. From the table of contents, a reader reaches `#download`, `#mods`, and `#cheats` without reading the chapters in between. The URL fragment matches the chapter on screen.
4. `#download` contains only official store links, each with a checked date. `#mods` links out and contains no mod archive. `#cheats` shows the three groups, names game and platform on every entry, and warns about achievements and saves.
5. The cover and the colophon both state that the site is fan-made and is not affiliated with Colossal Order or Paradox Interactive.
6. On a narrow viewport and a wide viewport, the chapter text is readable and the table of contents is reachable. Reduced motion turns off the chapter transition.
7. The repository contains no game binaries, cracks, repacks, or mod archives.
