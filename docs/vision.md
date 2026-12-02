# Cities: Skylines Fansite — Vision

A static, book-like landing page that introduces **Cities: Skylines** to people who have never heard of it, and gives existing fans a curated place for mods, official download links, cheats, and reference material.

The site is a publication. It is read from top to bottom, or by chapter. It does not become an application: no accounts, no feeds, no dashboards, no live data.

## One-sentence vision

Open the page and walk through the game the way you would open a well-designed book: what it is, why people love it, how to get it, and where to go deeper — without leaving the story to hunt through wikis, store pages, and forum threads.

## Who it is for

**Newcomers.** People who saw a screenshot, a friend’s city, or a video and do not know the name, the genre, or whether the game is for them. The opening chapters answer: what you do, how a city grows, what “success” looks like, and which edition to buy.

**Fans.** People who already play and want a single, calm index: where to download the game, which mods are worth knowing, how cheats and console commands differ, and which expansion changes the game. The site points at sources. It does not replace Steam Workshop, Paradox Mods, or the official manual.

Both audiences share one page. Newcomers start at the beginning. Fans jump from the table of contents. Nothing is locked behind a login or a “fan mode.”

## What the experience is

An **interactive book** on one landing narrative:

- A fixed table of contents that stays available while you read.
- Chapters with a clear start and end, set in long-form prose, short asides, and illustrated breaks.
- Interaction that serves reading: smooth movement between chapters, expandable asides, comparison tables (editions, DLCs, mods), and anchored links.
- A visual pace closer to a magazine feature than to a web app: large type, generous space, images of cities and systems, and a few moments of motion when a chapter changes.

The whole work ships as **static files**. Every fact, link, and list lives in the repository and is baked into HTML at build time. Updating the site means editing a chapter and publishing again. There is no database and no content API.

## Content

Use the official name **Cities: Skylines** (Colossal Order, published by Paradox Interactive). Treat the series as two books inside one volume:

1. **Cities: Skylines** (2015) — the mature, heavily modded city builder.
2. **Cities: Skylines II** (2023) — the sequel, with its own editions, mods platform, and current state.

Each factual chapter should be checked against official or primary sources (Paradox, Steam, console stores, the in-game build) before it is published. The vision fixes the *shape* of the book; it does not freeze numbers, prices, or patch notes.

### Opening — for someone who has never heard of it

- What kind of game it is: a city builder about zoning, roads, services, budget, and the life of a place you design.
- The fantasy: start with a plot of land, lay roads, zone homes and jobs, keep people moving, and watch a skyline appear.
- What the player actually does in the first hour, in plain language.
- What the game is loved for: traffic as a puzzle, mods, the look of a custom city, the long game of “one more district.”
- What it asks of you: time, patience, and an interest in systems. It is a deep simulation with a gentle first evening, not a short action game.

### The series

- Cities: Skylines and Cities: Skylines II side by side: fantasy, platforms, mod support, and who should start where.
- A honest snapshot of each game’s reputation, dated in the chapter so it can be revised when the games change.
- Editions and major expansions as a readable catalog (name, what it adds, who it is for), with links to the store page. The site describes DLC. It does not sell keys or host installers.

### How to get the game

- Official download and store links only: Steam, Paradox, and the console stores that currently sell each game.
- Platform notes a buyer needs (PC vs console, what “Workshop” means on PC).
- A short “if you only buy one thing first” recommendation, written as opinion and labeled as such.

### For fans

- **Mods.** A curated, static guide: what modding is, where mods live (Steam Workshop for the first game, Paradox Mods for the sequel), a short list of well-known mods by purpose (traffic, graphics, gameplay), and how to install them at a high level. Entries are descriptions plus outbound links. The site does not host mod files.
- **Cheats and commands.** A reference chapter that separates three things fans usually lump together: built-in options and milestones, developer/console commands, and mods that change money, unlocks, or simulation. Each entry names the game and platform it applies to. Commands are quoted as reference, with a note that they can affect achievements and saves.
- **Practical reference.** Starting tips, common failure points (budget, traffic, services), and where to read further (official wiki, patch notes). Depth stays at “enough to orient,” with links for the rest.

### Closing

- A short colophon: fan-made, not affiliated with Colossal Order or Paradox Interactive.
- Credits for images and a rule for what may be shown (own screenshots, press assets used within their terms, official links).

## Editorial rules

- **Static truth.** If a fact can change (price, mod compatibility, patch, store URL), the chapter says when it was last checked.
- **Link out for files.** Game builds, DLC, and mods are obtained from their official or author pages. This site never hosts the game, cracks, or repacked mods.
- **Curated, not complete.** A wiki tries to list everything. This book chooses what a new reader and a returning player need on one sitting. Completeness is a link, not a promise.
- **One voice.** Write like a knowledgeable friend showing the game, in the second person when teaching (“you place a road”), and in a neutral voice when listing facts.
- **Name the game correctly** and keep the first game and the sequel from blurring into one product.

## Technology

The book is a **Vue 3** site, built with **Vite** and published as static files.

Vue draws the reading experience: one shared layout (cover, table of contents, chapter, colophon), chapter views, expandable asides, comparison tables, and the motion between chapters. Facts live in the repository as Markdown or TypeScript content modules, imported by those components and compiled into the build. A static prerender step (`vite-ssg` or the equivalent) writes HTML for every chapter into `dist`, which deploys to any static host (GitHub Pages, Cloudflare Pages, Netlify, or a plain web server).

Vue is the interface of the book. It holds layout and reading interactions. It does not grow into accounts, a client cache of user data, or requests that load chapter text after the page opens. Everything a reader can see is already in the build.

### What “interactive” is allowed to mean

Vue may do this:

- In-page chapter navigation and deep links (`#traffic`, `/skylines-ii`).
- Expandable notes, tabs that only show and hide content already prerendered on the page, and light scroll or chapter transitions.
- Hydration of that behavior on top of the prerendered HTML, so the words are in the page before Vue runs.

Kept out of the product:

- User accounts, comments, ratings, and saved progress on a server.
- Search backed by a service. A static page filter over the table of contents is enough if search is wanted later.
- A CMS, admin panel, or any content loaded from an API at runtime.
- Mod browsers, download managers, or anything that fetches Workshop/Paradox catalogs live. Curated lists are edited by hand.

## Shape of the first version

One deployable static site with these chapters, in this order:

1. Cover and table of contents
2. What Cities: Skylines is
3. Your first hour
4. The two games, compared
5. Editions and expansions
6. Download and store links
7. Mods
8. Cheats and commands
9. Tips when a city starts to fail
10. Colophon

Success for that version: a newcomer can explain the game after the opening chapters, and a fan can reach mods, download links, and cheats from the contents without scrolling the whole book. Chapter text is present in the prerendered HTML. Motion, expand/collapse, and chapter transitions run in Vue after hydration.

## Out of scope

- A mod manager, map viewer, save editor, or any tool that acts on the game.
- Community features: forums, profiles, uploads, leaderboards.
- News that updates itself. Patch notes belong in a chapter that a person edits.
- Official partnership. The tone stays clearly fan-made.
- Mobile applications. The book should read well on a phone browser; it is still a website.

## Open decisions

- Whether the public URL covers the whole series or leads with the first game and treats the sequel as a later part.
- Whose screenshots may be used, and whether the first version ships with type and layout only.
- Language of the first edition (this vision is in English; the site can be written in another language without changing the structure).
