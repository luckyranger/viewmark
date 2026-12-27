# ViewMark

A Progressive Web App (PWA) for viewing Markdown files. Built with **Vue 3**,
**Vite**, and **Bootstrap 6** — with all third-party assets (Bootstrap, the
"Play" font, and icons) served locally. No CDN dependencies.

> **Note on Bootstrap 6:** Bootstrap 6 is still in pre-release. This project
> pins `bootstrap@6.0.0-alpha.2`. Expect API changes until a stable release
> ships; update the version in `package.json` and re-check your styles when
> upgrading.

## Features

- ⚡ Vue 3 + Vite dev server with HMR.
- 📱 Progressive Web App (installable, offline-capable via Workbox).
- 🎨 Bootstrap 6 (local, compiled from source Sass — no CDN).
- 🌗 Dark / light mode with a UI switcher, persisted to `localStorage` and
  seeded from the OS `prefers-color-scheme`.
- 🔤 Self-hosted "Play" font (local `.woff2`, no Google Fonts request).
- 🧭 Landing page with a collapsible left navigation pane and a main content
  area (Markdown rendering will be added later).

## Prerequisites

- Node.js 20.19+ / 22.12+ (the project was created against Node 22)
- npm (or an equivalent package manager)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

### Regenerating PWA icons

Icons are generated from `public/logo.svg` with the `@vite-pwa/assets-generator`:

```bash
npm run icons
```

## Project structure

```
viewmark/
├── index.html              # HTML entry (includes pre-paint theme script)
├── vite.config.js          # Vite + Vue + PWA configuration
├── public/
│   ├── logo.svg            # Source for generated PWA icons
│   └── robots.txt
└── src/
    ├── main.js             # App bootstrap
    ├── App.vue             # App shell (header, nav, content)
    ├── assets/fonts/       # Self-hosted Play .woff2 files (+ OFL license)
    ├── composables/
    │   └── useTheme.js     # Dark/light theme state + toggle
    ├── components/
    │   ├── AppNav.vue      # Collapsible left navigation pane
    │   ├── MarkdownView.vue# Placeholder for future Markdown rendering
    │   └── ThemeToggle.vue # Dark/light switcher
    └── styles/
        ├── fonts.scss      # @font-face rules for Play
        └── main.scss       # Bootstrap 6 import + app-level styles
```

## Theming

- Bootstrap 6 follows the OS preference by default via `color-scheme: light dark`.
- The app explicitly sets `data-bs-theme="light" | "dark"` on `<html>`, both in an
  inline script (to avoid a flash) and from `useTheme.js`.
- Customize colors via CSS variables (Bootstrap 6's first-class customization
  layer) in `src/styles/main.scss`.

## Markdown rendering

Not implemented yet (as requested). The `MarkdownView.vue` component is a
placeholder; the rendering logic will be added in a future step.
