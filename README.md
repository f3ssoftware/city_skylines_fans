# Cities: Skylines fansite

A static book about Cities: Skylines (2015). The product intent is in [docs/vision.md](docs/vision.md). The first version is specified in [docs/requirements.md](docs/requirements.md).

The site is Vue 3, built with Vite, and prerendered to HTML with vite-ssg. The page does not load text from an API.

Open `?lang=en`, `?lang=pt`, `?lang=es`, or `?lang=fr`. Any other value, or no parameter, shows English. The parameter is not case-sensitive. Display copy lives in `src/i18n/locales/`. Links, dates, and catalog records stay in `src/content/`. Chapter order lives in `src/content/chapters.ts`, and each chapter’s component is registered in `src/components/chapters/registry.ts`. The prerendered HTML is English; the page switches language after it loads.

How to change the book is in [CONTRIBUTING.md](CONTRIBUTING.md).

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
| `src/i18n/locales/` | Display copy in English, Portuguese, Spanish, and French |
| `src/content/chapters.ts` | Chapter order, ids, and title keys |
| `src/components/chapters/registry.ts` | The component that renders each chapter |
| `src/content/figures.ts` | Official store screenshots used in the chapters |
| `src/content/edition.ts` | The date of this edition of the book |
| `src/content/first-hour.ts` | First-hour step ids |
| `src/content/systems.ts` | The five system ids of the 2015 game |
| `src/content/editions.ts` | Edition and expansion records |
| `src/content/stores.ts` | Official store links |
| `src/content/mods.ts` | Mod platforms and the curated picks |
| `src/content/cheats.ts` | Built-in options, commands, and cheat mods |
| `src/content/tips.ts` | Tip ids and further-reading links |

A screenshot is an official Steam store image. Its address lives in `src/content/figures.ts`, and the caption lives with the other copy in `src/i18n/locales/`. The caption links back to the store page.

Curated mods, commands, and expansions start empty where a record has not been checked against Steam, Paradox, or the in-game build. Add a record to the matching array. Each record carries `checkedOn` as `YYYY-MM-DD`.
