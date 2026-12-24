# Zaheer Ahmed — Portfolio (v2)

Personal portfolio of **Zaheer Ahmed**, Full-Stack & AI Software Engineer,
live at [www.zaheer.tech](https://www.zaheer.tech) (the apex domain redirects
to `www`).

Editorial engineering-index design: warm paper `#f4f1ea`, ink `#16130f`,
signal orange `#ff4d00`. Type: **Archivo** (display), **Instrument Serif**
(italic accents), **JetBrains Mono** (data labels). No gradients-as-decoration,
no glass blobs, no emoji icons — every icon is inline SVG.

## What's on the page

- Hero with availability line, portrait plate, stats, and **Download CV**
  (`public/pdf/resume.pdf`)
- Selected work — expandable index rows (Zaheer's AI, Medinsight, NeuroMed)
  with real screenshots, periods, tags, and live/source links
- Profile, a 31-tool stack index across five groups, and a filterable record
  of 14 education / award / certification / leadership entries
- Dark contact section with copy-email and a Resend-backed form

All content lives in [`src/data/content.ts`](src/data/content.ts) — edit there
and every section updates.

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
pnpm lint
pnpm typecheck
```

Requires Node `>=20.9`. The package manager is pinned to `pnpm@10.28.0`.

## Contact form

Uses Resend. Copy `.env.example` to `.env.local` and set:

```text
RESEND_EMAIL_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
SENDER_EMAIL="onboarding@resend.dev"
RECEIVING_EMAIL="your_email@example.com"
```

On Vercel these are already set for Production and Preview. The API route
validates and length-caps every field, drops honeypot submissions, rate-limits
bursts, and — in production — answers honestly instead of faking success if
the env vars are ever missing. Demo mode only appears in local development.

## Deployment

Pushing to `main` deploys to production on Vercel (project
`portfolio-website-grvp`), which serves `www.zaheer.tech`.

## Notes

- Canonical URL is `https://www.zaheer.tech`; `public/robots.txt` and
  `public/sitemap.xml` point there, and the layout emits Person / WebSite /
  ProfilePage structured data plus a generated 1200×630 social card.
- The previous (v1) component tree under `src/components/{cards,layouts,
  sections,three,ui}`, its data files, and `design-system/` are retired.
  They are excluded in `tsconfig.json` / `eslint.config.mjs` until deleted
  from the repo; nothing imports them.
- `public/img/homeBg.webp` and `public/svg/code.svg` are v1 assets kept only
  until the same cleanup.
