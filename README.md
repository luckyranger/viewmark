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
- 🧭 Landing page with a collapsible left navigation pane and a main content area.
- 📝 Markdown viewer: open a `.md` file (picker or drag-and-drop) and render it
  with GitHub-flavored features — tables, task lists, syntax-highlighted code
  blocks, Mermaid diagrams, and KaTeX math.

## Markdown rendering

Select a `.md` file with the **Choose file** button or drag-and-drop one onto
the content area. The document is rendered with:

| Feature | Library | Notes |
| --- | --- | --- |
| Core Markdown + GFM (tables, strikethrough, autolinks) | [`markdown-it`](https://markdown-it.github.io/) | `html` is disabled for safety |
| Task lists | `markdown-it-task-lists` | `[x]` / `[ ]` |
| Heading anchors | `markdown-it-anchor` | slugified `id`s on headings |
| Code highlighting | [`highlight.js`](https://highlightjs.org/) | common-language build; theme-adaptive palette |
| Diagrams | [`mermaid`](https://mermaid.js.org/) | fenced ` ```mermaid ` blocks; lazy-loaded |
| Math | [`katex`](https://katex.org/) via `markdown-it-texmath` | `$…$` inline, `$$…$$` display |
| Zoom & pan | [`panzoom`](https://github.com/anvaka/panzoom) | images and mermaid diagrams |

All of these are bundled locally — no CDN, no runtime network requests. Mermaid
is loaded lazily (only when a document actually contains a diagram), and KaTeX's
fonts are emitted into the build and only fetched by the browser when math is
present.

### Zooming and panning figures

Images and Mermaid diagrams can be inspected up close:

- **Drag** to pan (mouse or touch), **pinch** to zoom on touch devices.
- **Ctrl/Cmd + mouse wheel** zooms in/out.
- A small toolbar (zoom in / zoom out / reset) appears when hovering a figure,
  and is always visible on touch devices.

### Notes & current limitations

- Relative image paths (e.g. `![alt](./img.png)`) are rendered as-is; since the
  app reads a single file via a picker, it has no directory context to resolve
  sibling files. Absolute URLs and data URIs work normally.
- Mermaid diagrams re-render when the color mode changes; a malformed diagram
  shows the raw source plus the parser error instead of crashing the view.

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
    ├── lib/
    │   ├── markdown.js     # markdown-it setup (GFM, highlight, math, mermaid fence)
    │   └── mermaid.js      # Lazy-loaded Mermaid diagram renderer
    ├── components/
    │   ├── AppNav.vue      # Collapsible left navigation pane
    │   ├── MarkdownView.vue# File picker + rendered document
    │   └── ThemeToggle.vue # Dark/light switcher
    └── styles/
        ├── fonts.scss      # @font-face rules for Play
        ├── main.scss       # Bootstrap 6 import + app-level styles
        └── markdown.scss   # Document typography, code, mermaid, katex
```

## Theming

- Bootstrap 6 follows the OS preference by default via `color-scheme: light dark`.
- The app explicitly sets `data-bs-theme="light" | "dark"` on `<html>`, both in an
  inline script (to avoid a flash) and from `useTheme.js`.
- Customize colors via CSS variables (Bootstrap 6's first-class customization
  layer) in `src/styles/main.scss`.
