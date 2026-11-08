# Bildungsakademie Kiel (Next.js)

Pixel-faithful migration of [bildungsakademie-kiel.de](https://www.bildungsakademie-kiel.de/) from Webflow into Next.js.

## Run

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npm start
```

## What’s included

- All 13 Webflow pages (routes match the live site)
- Local copies of CSS, images, fonts, PDFs, and Webflow/GSAP scripts under `public/assets`
- Page HTML/text/styles extracted into `content/pages.json` and `content/site.json`

## Re-import from Webflow

1. Refresh HTML into `/tmp/bak-scrape/*.html` (and `site.css`)
2. Run:

```bash
python3 scripts/import-webflow.py
```

## Note on forms

Contact forms still use the original Webflow/Turnstile markup. Submissions need a new backend (or Webflow form endpoint wiring) before they work on a non-Webflow host.
