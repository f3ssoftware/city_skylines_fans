# Contributing

The book is static. A change is a file edit, then `npm run typecheck` and `npm run dev`.

## Where a change goes

| You want to… | Edit |
| --- | --- |
| Change a sentence | `src/i18n/locales/` for every language, and `src/i18n/schema.ts` when the shape changes |
| Change chapter order or a chapter title key | `src/content/chapters.ts` |
| Add the component for a chapter | `src/components/chapters/` and the map in `src/components/chapters/registry.ts` |
| Add a store link, mod, cheat, or edition | The matching file in `src/content/`. Keep `checkedOn` as `YYYY-MM-DD` |
| Add a screenshot | `src/content/figures.ts` for the address, and a `figures` caption in every locale |

Display copy stays in the locale files. `src/content/` holds ids, links, and dates, and does not import Vue. Chapter components render one chapter’s body. The number, the title, and the section id come from `Chapter.vue`, which reads `src/content/chapters.ts`.

## A new chapter

1. Add a `key` to `chapters` in `src/i18n/schema.ts` and fill that key in `en.ts`, `pt.ts`, `es.ts`, and `fr.ts`.
2. Add the chapter to `src/content/chapters.ts`. The `key` has to be one of those locale keys. Order in this list is the book order.
3. Add a component under `src/components/chapters/`. It renders the body only.
4. Register it in `src/components/chapters/registry.ts`. Typecheck fails if a chapter in the list has no component.

## Conventions

Components use `<script setup lang="ts">`. Shared browser behavior goes in `src/composables/`. A link that leaves the site uses `OutboundLink`, so `rel="noreferrer"` stays in one place. The page is English in the prerendered HTML; `useLocaleQuery` reads `?lang=` after mount so hydration matches that HTML.
