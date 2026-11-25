# AGENTS.md

## Project layout

- `src/index.html.ts`: exports `html({ lang }): string`, which returns the whole page's HTML as a multiline template string (preceded by a `/* HTML */` comment for editor syntax highlighting).
- `src/flags.html.ts`: the language flag SVGs.
- `src/translation/`: `en.json`, `fr.json`, `sv.json` hold the page text by key; every key must exist in all three (English is the reference). `index.ts` exports `TranslationKey`, `LANGUAGES`, `translate(key, lang)` (page content; values may contain inline HTML; returns a `<span data-translation-key>`) and `translateText(key, lang)` (escaped plain text for attributes and `<title>`; keys prefixed `meta.`, `aria.` or `photo.`).
- `src/style.css`: the page's stylesheet.
- `scripts/build.ts`: build script (esbuild). Minifies the CSS into `docs/style.css` (linked, not inlined), renders one page per language (`docs/index.html` for English, `docs/fr/index.html`, `docs/sv/index.html`) and copies `src/assets/` to `docs/assets/`. Run with `npm run build`, or `npm run dev` to rebuild on changes in `src/` and serve `docs/` at http://localhost:3000 (pages use root-absolute URLs like `/assets/photo.webp`, so they must be served, not opened from disk).
- `docs/`: build output (committed, so it can be served e.g. by GitHub Pages).

## Conventions

- Prefer arrow functions over `function` declarations (e.g. `export const html = (): string => ...`).
- Keep the `/* HTML */` comment before HTML template strings.
