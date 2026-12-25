# Hollow Media

**Ideas beyond the ordinary.**

The marketing site for Hollow Media — an independent creative and digital
studio. Built as an immersive editorial flow (hero → capability ticker → intro →
featured work → services → principles → approach → about → statement → contact)
plus dedicated Work and Contact pages and detail pages for each concept study,
set in an infinite dark violet void filled with chrome and glass sculpture.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React 19 + TypeScript (strict)
- Tailwind CSS v4
- Motion for React (`motion/react`, `LazyMotion` + `m.*` only)
- Lucide icons
- `next/image` with AVIF/WebP output

Typography: Space Grotesk (display), Inter (body), JetBrains Mono (labels),
loaded via `next/font/google`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
```

Copy `.env.example` to `.env.local` to configure the site.

## Site structure

| Route | Purpose |
| --- | --- |
| `/` | Hero, ticker, intro, featured work, services, principles, approach, about, statement, contact |
| `/work` | Full work index — concept study grid plus a compact index table |
| `/work/[slug]` | Concept study detail pages (statically generated from `src/lib/projects.ts`) |
| `/contact` | Standalone project enquiry page (same form as the home contact section) |
| `/api/contact` | Contact form delivery (webhook or Resend) |
| `/sitemap.xml`, `/robots.txt` | Generated from `NEXT_PUBLIC_SITE_URL` |

Content lives in `src/lib/`:

- `site.ts` — name, metadata, metadata line, navigation, CTA, contact email and social links (env-driven)
- `services.ts` — the five service categories
- `projects.ts` — conceptual case studies; replace or extend with real work
- `principles.ts` — the nine studio principles shown in the tilted card wall
- `process.ts` — the four-stage approach
- `toolbox.ts` — tool names for the toolbox marquee
- `globe-dots.ts` — generated land-dot coordinates for the CSS globe (see below)

## Original artwork

Every visual on the site is an original procedural render created for Hollow
Media — no stock photography. Assets live in `public/assets/` as optimized
WebP files and are produced by the scripts in `scripts/`:

```bash
node scripts/render-art.mjs     # render masters + optimize into public/assets
```

The manifest in `scripts/art/assets.js` lists each asset, its scene, output
dimensions and default alt text. The hero uses an art-directed pair: a 16:9
render on desktop and a 9:16 render on mobile.

The About section's dot globe is generated from Natural Earth land geometry:

```bash
node scripts/make-globe.mjs    # rewrites src/lib/globe-dots.ts
```

The script caches the source GeoJSON in `scripts/art/renders/`.

## Honest content

The site deliberately avoids invented credentials. There are no fake clients,
testimonials, awards, founder biographies, company history, team sizes, office
locations or numeric results. In place of the usual agency proof blocks:

- the tilted card wall shows **studio principles** rather than testimonials;
- the About section shows **honest descriptors** (`01 Studio`, `05 Disciplines`,
  `∞ Directions`, `360° Perspective`) rather than invented metrics;
- the Work section and `/work/[slug]` pages are **concept studies** — illustrative
  projects created to explore possible directions, clearly labelled as not
  client engagements;
- the /work index lists those studies rather than invented award wins.

Replace `PROJECTS` in `src/lib/projects.ts` with real case studies when
available.

## Design language

The layout follows a floating-pill navigation, full-bleed hero, capability
marquee ticker, browser-frame featured work stack, staggered service cards,
tilted principles wall, numbered approach timeline, stats/globe/toolbox bands,
cinematic statement and large-wordmark footer — a familiar studio-site flow
rebuilt with Hollow Media's own art direction: near-black void backgrounds,
violet atmosphere, chrome and glass renders, and restrained iridescent accents
(lime and pink only as reflections in artwork).

Design tokens live in `src/app/globals.css` (`@theme`): void/deep/aubergine/
shadow/deep-violet/electric/soft/lavender/silver/pearl/lime/holo-pink, plus
monospace label utility classes (`.eyebrow`), `.metal-text`, `.media-frame`,
`.marquee-track`, `.object-float` and the globe styles. Motion respects
`prefers-reduced-motion` throughout; a violet cursor glow appears only on
fine-pointer devices and is hidden for reduced motion.

## Concept studies

The work section and `/work/[slug]` pages are **concept studies** — illustrative
projects created to explore possible directions. They are clearly labelled as
not client engagements, and no real clients, awards or results are implied.
Replace `PROJECTS` in `src/lib/projects.ts` with real case studies when
available.

## Contact form delivery

`POST /api/contact` validates the submission server-side (the same validation
runs in the browser) and then delivers it using the first configured option:

1. **Webhook** — set `CONTACT_WEBHOOK_URL` (and optionally `CONTACT_WEBHOOK_TOKEN`).
   The endpoint receives a JSON body:
   `{ name, email, company, service, budget, message, submittedAt, source }`.
2. **Resend** — set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.
   The enquiry is sent as plain text with `reply_to` set to the visitor's email.

If neither is configured the API returns `503` and the form **never fakes
success**: it shows a fallback panel with a prefilled `mailto:` link (when
`NEXT_PUBLIC_CONTACT_EMAIL` is set) and a copy-to-clipboard option. A hidden
honeypot field silently accepts bot submissions.

> The form's "delivery connected" note is computed when the page is rendered;
> the home page is static, so rebuild after changing delivery env vars.

## Accessibility & motion

- Semantic landmarks, skip link, keyboard-accessible mobile menu with `inert`
  background handling and `Escape` to close, labelled form fields with error
  announcements, visible focus states.
- All motion respects `prefers-reduced-motion`; the site is fully usable with
  animations disabled. The hero is a static image (no WebGL), so it renders
  without JavaScript-dependent visuals.

## Deployment

Set the environment variables above in your host, then deploy. `NEXT_PUBLIC_SITE_URL`
must be the production origin so canonical, Open Graph and sitemap URLs resolve.
