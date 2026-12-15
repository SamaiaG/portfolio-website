# samaiagahramanov.de

Samaia Gahramanov's UX/UI portfolio, live at [samaiagahramanov.de](https://samaiagahramanov.de), in English and German.

## Tech

- React and Vite, React Router for the pages
- Every page in both languages is prerendered to static HTML at build time (server-side render of the app, `src/entry-server.jsx` + `scripts/prerender.mjs`), then hydrated in the browser
- Images: WebP with srcset, made from the originals in `image-sources/`

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Builds the site into `dist/`, including the prerendered pages, sitemap and redirect pages |
| `npm run images` | Converts the images in `image-sources/assets/` to WebP in `public/assets/` (needs `cwebp` and `ffmpeg`: `brew install webp ffmpeg`) |
| `npm run i18n:check` | Lists texts that are missing or still untranslated in German |
| `npm run a11y` | Builds, then runs an accessibility check (axe) on every page; results in `a11y-report/` |
| `npm run lint` | ESLint |

## Translations

English is the default at `/`, German lives under `/de`.

- Interface texts: `src/i18n/en.json` and `src/i18n/de.json`
- Projects: `src/data/projects.en.json` and `src/data/projects.de.json`
- Case studies: `src/data/case-studies/en/` and `src/data/case-studies/de/`
- Texts that are meant to be the same in both languages: `src/i18n/same-in-german.json`

Run `npm run i18n:check` after changing texts.

## Deploy

Pushing to `main` builds and deploys the site to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`).
