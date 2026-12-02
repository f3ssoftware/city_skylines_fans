# Cities: Skylines fansite

A static book about Cities: Skylines and Cities: Skylines II. The product intent is in [docs/vision.md](docs/vision.md). The first version is specified in [docs/requirements.md](docs/requirements.md).

The site is Vue 3, built with Vite, and prerendered to HTML with vite-ssg. Chapter text lives in `src/content/` and is compiled into the build. The page does not load that text from an API.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` writes the book to `dist/`. That folder is what a static host serves.

## Where the book is edited

| File | What it holds |
| --- | --- |
| `src/content/what-it-is.ts` | Opening chapter, and the list of figures |
| `src/content/first-hour.ts` | First-hour steps |
| `src/content/comparison.ts` | The two games, side by side |
| `src/content/editions.ts` | Editions and expansions |
| `src/content/stores.ts` | Official store links and the labeled opinion |
| `src/content/mods.ts` | Mod platforms and the curated picks |
| `src/content/cheats.ts` | Built-in options, commands, and cheat mods |
| `src/content/tips.ts` | Budget, traffic, services, and further reading |
| `src/content/colophon.ts` | Disclaimer and image credit |

A figure is added by putting an entry in `figures` inside `what-it-is.ts`: `src`, `alt`, and `credit`. The colophon states when the edition has no images.

Curated mods, commands, and expansions start empty where a record has not been checked against Steam, Paradox, or the in-game build. Add a record to the matching array. Each record carries `checkedOn` as `YYYY-MM-DD`.
