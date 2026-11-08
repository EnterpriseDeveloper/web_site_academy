# Bildungsakademie Kiel (Next.js)

Next.js App Router rebuild of [bildungsakademie-kiel.de](https://www.bildungsakademie-kiel.de/).

This is a real React/Next.js application (not a Webflow HTML dump): shared `Header` / `Footer`, route-based pages, site CSS, and local assets.

## Run

```bash
npm install
npm run dev
```

```bash
npm run build
npm start
```

## Structure

```
app/                  # routes (one folder per page)
components/           # Header, Footer, icons, SiteEffects
lib/site.ts           # nav, contact, metadata
styles/               # shared effects + page-specific CSS
public/assets/        # images, fonts, PDFs, original site stylesheet
scripts/              # import + HTML→JSX helpers
```

## Pages

`/`, `/ueber-uns`, `/deutschkurse`, `/massnahmen`, `/weiterbildung`, `/standorte`, `/partner`, `/kontakt`, `/impressum`, `/datenschutz`, `/kiel-zentrum`, `/kiel-wellsee`, `/hamburg-steindamm`

## Forms

Contact forms post to `POST /api/contact`. Wire email/CRM inside `app/api/contact/route.ts`.

## Design CSS

Visual styles come from the migrated Webflow stylesheet:

`public/assets/bildungsakademie-kiel-komplett-neu.webflow.shared.0ef3a61ea.css`

Page interaction styles live in `styles/site-effects.css` and `styles/pages/*`.
