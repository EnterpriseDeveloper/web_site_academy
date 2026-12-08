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

## Vercel deployments

Git integration deploys the `main` and `stage` branches, as configured in
`vercel.json`. Check the Vercel status on the pushed commit to confirm the
deployment completed.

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

## Cookiebot

The official Cookiebot banner and privacy trigger use the academy's existing
domain group on the canonical `www.bildungsakademie-kiel.de` host. To enable the
same widget on another host, register it in Cookiebot first, then include it
in the comma-separated `COOKIEBOT_ADDITIONAL_HOSTS` environment variable.
Set `COOKIEBOT_DOMAIN_GROUP_ID` if the project moves to a different domain group.

## Forms

Contact forms post to `POST /api/contact`, which sends the submission from
`website@bildungsakademie-kiel.de` to `info@bildungsakademie-kiel.de` by SMTP.
The visitor's email is used as the reply address. Set `CONTACT_SMTP_USER` and
`CONTACT_SMTP_PASSWORD` for an account authorized to send from the website
address in the server environment (`.env.local` for local development and
Production environment variables on Vercel). The default SMTP host is
`w0206649.kasserver.com` on port 465 (TLS). Set `CONTACT_SMTP_HOST` and
`CONTACT_SMTP_PORT` if the mailbox uses a different SMTPS endpoint. The form
reports success after the SMTP server accepts the message.

## Site languages

German copy lives in the pages and shared components. The English, Ukrainian,
Arabic, Dari, Russian, Turkish, French, and Armenian dictionaries are stored in
`public/translations/` and served with the site.
The Kurmanji dictionary covers the home, German courses, and contact pages, plus
shared navigation and form text. Missing translations fall back to German.
No API key is required to display them. Add a language to `availableLanguages` in
`lib/languages.ts` after its dictionary is ready.

Run `npm run --silent translate:site -- --list` with Node.js 24 to extract the
current German strings. To generate dictionaries with the optional Azure script,
configure `AZURE_TRANSLATOR_KEY` and, for a regional resource,
`AZURE_TRANSLATOR_REGION` in `.env.local`, then run `npm run translate:site`.
Existing translations of unchanged strings are kept.

## Site assistant

Create a secret key in [OpenAI Platform](https://platform.openai.com/api-keys).
Add it to `.env.local` in the project root and restart `npm run dev`.

```dotenv
OPENAI_API_KEY=your_openai_project_key
```

The key is server-only. For a Vercel deployment, add the same variable to the
deployment environment and redeploy. The default model is `gpt-6-luna`.
The search index is generated from the site pages and FAQ when development
starts and before production builds.

## Design CSS

Visual styles come from the migrated Webflow stylesheet:

`public/assets/bildungsakademie-kiel-komplett-neu.webflow.shared.0ef3a61ea.css`

Page interaction styles live in `styles/site-effects.css` and `styles/pages/*`.
