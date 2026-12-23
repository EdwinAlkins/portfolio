# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Dev server at http://localhost:3000 (alias: npm run dev)
npm run build      # TypeScript check + Vite build + static pages (scripts/prerender.mjs) → build/
npm run lint       # ESLint — currently broken: eslint is neither installed nor configured
npm run deploy     # Build then push to GitHub Pages
npm run generate-pdf  # Render the CV to public/pdf/cv-william-nauroy-v2.pdf (see "CV" below)
npm run db-editor  # Local GUI to edit public/db.json — http://127.0.0.1:5174 (dev tool, not part of the app)
```

There is no test suite for the app (no test runner installed); `npm run build` (type check) is the check to run.

## Skills du repo

Skills versionnés dans `.claude/skills/` (`interview-prep/` reste local, ignoré par git) :

- **Ne jamais lire `public/db.json` en entier** (Read, cat…) : passer par le skill `db-query`
  (`node .claude/skills/db-query/db.mjs`) pour lister, récupérer un élément ou quelques champs.
- Ajout ou réécriture d'un projet : skill `project-creator` — proposer le texte et attendre un
  "valider" explicite avant toute écriture dans `db.json`.

## Architecture

### Data layer

All content (articles, projects, experiences) is stored in `public/db.json` — no backend. The `src/utils/dbUtils.ts` module provides async fetch wrappers (`getProjects`, `getArticles`, `getExperiences`, `getExperienceById`) that resolve URLs relative to the Vite `BASE_URL` (`/portfolio/`).

Local project images live under `public/projects/<slug>/` and are referenced in db.json as `/portfolio/projects/<slug>/<file>` (external URLs work too). Articles are only external links (`url` to dev.to / Medium); there is no article content in the repo. Projects and articles are displayed sorted by their `order` field.

### Dev tool: db.json editor

`devtools/db-editor/` is a standalone local editor for `public/db.json`, decoupled from the React
app (not in `src`, not in `tsconfig.json`'s `include`, never built or deployed). `npm run db-editor`
starts a zero-dependency Node server on `127.0.0.1:5174` (`server.mjs`) serving a single vanilla-JS
page (`index.html`): tabs for the three collections, drag-to-reorder (which rewrites the `order` of
projects and articles), image thumbnails, a markdown preview and pre-save validation.

The writer reproduces the file's exact on-disk format — 2-space indent, non-ASCII escaped as
`\uXXXX`, no trailing newline, keys in the order declared by `SCHEMA` in `index.html` — so saving
without editing anything leaves `git diff` empty. Keep that property when touching either file.
Every save first copies the previous content to `public/db.json.bak` (gitignored via `*.bak`).

### Routing

`App.tsx` mounts a `BrowserRouter` with a fixed `/portfolio/` base (set in `vite.config.mts`). All routes beyond home are lazy-loaded with `React.lazy`. Route structure:

| Path | View |
|------|------|
| `/` or `/portfolio` | Home |
| `/portfolio/about` | About |
| `/portfolio/experience` | Experience |
| `/portfolio/projects` | Projects list |
| `/portfolio/project/:slug` | Single project (Project.tsx) |
| `/portfolio/articles` | Articles list (each entry opens its external URL) |
| `/portfolio/privacy` | Privacy policy (analytics / cookies) |
| `*` (any other) | NotFound (catch-all 404) |

The project route uses the `slug`; the numeric `id` still works for old links.

### SEO / static pages

GitHub Pages answers 404 for any path without a file, so `scripts/prerender.mjs` (last step of
`npm run build`) writes `build/<route>/index.html` for every page and project, with its own title,
description, share image, canonical URL, JSON-LD and readable text, plus `sitemap.xml`. It replaces
the `seo:start` / `seo:end` block and the empty `#root` of `index.html`: keep both. Page titles and
descriptions live in `src/site.json`, shared with `usePageTitle()`; projects come from `db.json`.
A new route must be added to `App.tsx` and `src/site.json`. Slugs are public URLs: do not rename them.

### Styling

All styling uses **styled-components** (CSS-in-JS). Shared colour tokens are in `src/contantes/color.ts` — keep the `contantes` typo for consistency. The dark-theme palette:

```ts
blue1  = "#90cdf4"  // accent / links
black1 = "#030711"  // page background
black2 = "#09090b"  // command bar background
gray1  = "#e1e7ef"  // primary text
gray2  = "#a0aec0"  // secondary text
```

Font Awesome icons are loaded via CDN in `index.html` (`<link>` tag) — no npm package.

### Key components

- `src/views/Header/Header.tsx` — top navigation, mounts the command palette
- `src/components/CommandBarv2.tsx` — command palette (`Ctrl/Cmd + K`, built on `cmdk`): searches projects and articles from dbUtils, navigates via react-router
- `src/components/ConsentBanner.tsx` — GDPR consent banner for PostHog (shown while the choice is pending)
- `src/views/Projects/Project.tsx` — project page; `parseDescription()` renders `longDescription`. It is **not** Markdown: only paragraphs (blank line), `**bold**` and `- ` / `* ` bullets. Links, inline code, headings and numbered lists show up as raw text.
- `src/utils/mediaUtils.ts` — `isVideo()`: an image entry ending in `.mp4/.webm/.ogg` is rendered as a `<video>`

### CV

The CV is written in HTML/CSS and rendered to PDF with **WeasyPrint** (Python):

- Content: `cv/index.html`. Style and A4 layout: `cv/css/style.css` (`@page` / `@media print`). It sits outside `public/`, so the app does not serve it.
- `npm run generate-pdf` runs `uv run --directory cv main.py`. `uv` installs Python ≥ 3.14 and `weasyprint` from `cv/pyproject.toml` / `cv/uv.lock` on its own. WeasyPrint may need system libraries (Pango, Cairo).
- `cv/main.py` renders the HTML and CSS to `public/pdf/cv-william-nauroy-v2.pdf`, the file the site serves. The script holds no content: edit the HTML/CSS, then regenerate and check the PDF (WeasyPrint can render slightly differently from a browser).
- `*.pdf` is gitignored, so the generated PDF is not committed; it reaches the site through `npm run deploy`.
- `cv/generate-pdf.js` (Puppeteer, `npm run generate-pdf:old`) is the obsolete generator: do not use it.

Details: `cv/README.md`.

### Analytics

PostHog is initialized in `src/index.tsx` and the app is wrapped in `PostHogProvider` (`@posthog/react`). It reads two Vite env vars at build time — `VITE_PUBLIC_POSTHOG_TOKEN` and `VITE_PUBLIC_POSTHOG_HOST` — so a `.env` (or CI secrets) must define these for analytics to work.

### Build output

Vite outputs to `build/` (not `dist/`) with sourcemaps **disabled** (`sourcemap: false`). The `@` alias resolves to `./src`. `rollupOptions.output.manualChunks` splits vendor code into separate chunks: `analytics` (posthog) and `react-vendor` (react / react-dom / react-router).

### Deployment

`npm run deploy` runs `gh-pages -d build`, pushing to the `gh-pages` branch of the repository. The live site is at `https://edwinalkins.github.io/portfolio/`.
