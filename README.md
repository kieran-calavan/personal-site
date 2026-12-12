# kierancalavan.com

Personal site for Kieran Calavan, plus the product page for TennisBar. Fully static, fast, and dependency-light.

Live at **[kierancalavan.com](https://kierancalavan.com)**.

## Stack

- **[Astro](https://astro.build)** — static site generator outputting plain HTML/CSS with minimal vanilla JS and no client framework.
- **[Tailwind CSS](https://tailwindcss.com)** (v4) via `@tailwindcss/vite`, configured in [src/styles/global.css](src/styles/global.css) (`@theme`).
- **[Fontsource](https://fontsource.org)** — self-hosted fonts with no external font CDN:
  - Geist & Geist Mono (variable) on the main site and 404.
  - Barlow & Barlow Condensed on `/tennis-bar/`.
- **[GoatCounter](https://www.goatcounter.com)** — privacy-friendly, cookieless analytics loaded via [src/components/Head.astro](src/components/Head.astro).

Exact versions live in [package.json](package.json).

## Architecture

Three static routes rendered at build time:

```
src/
├─ components/
│  └─ Head.astro        # shared <head>: meta, canonical URL, OG/Twitter cards, favicons, GoatCounter
├─ data/
│  └─ site.ts           # shared contact links and external-link helpers
├─ layouts/
│  └─ BaseLayout.astro  # shell for home & 404: Geist fonts, global.css, cursor spotlight, optional lead widget
├─ pages/
│  ├─ index.astro       # home page: masthead + 3-column ledger (profile, projects + contact, details)
│  ├─ tennis-bar.astro  # TennisBar Mac app landing page at /tennis-bar/ (court-blue palette, Barlow)
│  └─ 404.astro         # custom 404 page (noindex)
├─ styles/
│  └─ global.css        # Tailwind v4 + @theme tokens, cursor spotlight, caret & underline effects
└─ env.d.ts
```

### Design & interaction notes

- **Home & 404:** Terminal/ledger aesthetic with monospace accents, a blinking caret, yellow accent (`--color-accent`), subtle SVG texture, and a pointer-eased cursor spotlight (skipped on touch devices and `prefers-reduced-motion`). On desktop, hovering or focusing a project prints its description in a reserved line under the list (no layout shift); on mobile, a disclosure button expands it under the project.
- **TennisBar (`/tennis-bar/`):** Standalone product page with a court-blue palette, an animated hero scoreboard rally (snapping to the break-point frame under `prefers-reduced-motion`), and touch-device detection that swaps "Download for Mac" for a "Send to your Mac" share/copy button. Downloads route through the Cloudflare Worker relay to count downloads.

## Project structure

```
.
├─ public/
│  ├─ CNAME                     # custom domain (kierancalavan.com) for GitHub Pages
│  ├─ favicon.svg, favicon-512x512.png
│  ├─ og.png                    # 1200×630 social preview card for the main site
│  ├─ bg-pattern.svg, bg-pattern-lit.svg
│  └─ tennis-bar/
│     ├─ downloads/TennisBar.zip
│     └─ images/                # app screenshots + 1200×630 TennisBar OG image
├─ src/                         # see Architecture above
├─ .github/workflows/deploy.yml # build + deploy to GitHub Pages
├─ astro.config.mjs
└─ package.json
```

## Local development

Requires Node 22+ (see [.github/workflows/deploy.yml](.github/workflows/deploy.yml)).

```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static build → dist/
npm run preview   # serve the production build locally
```

## Deployment

Pushes to `main` (or manual `workflow_dispatch`) trigger [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to **GitHub Pages**. The custom domain is configured via [public/CNAME](public/CNAME).

> Note: `.github/` is listed in [.gitignore](.gitignore). The workflow already lives in the remote repo, so deploys run — local edits to it need `git add -f .github/workflows/deploy.yml` to be committed.
