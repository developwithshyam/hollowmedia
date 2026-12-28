# Hollow Media

**Ideas beyond the ordinary.**

The marketing site for Hollow Media — an independent creative and digital
studio. Built as an immersive editorial flow (hero → pinned brand
statement → capability ticker → featured work → services → principles →
approach → about → statement → contact) plus dedicated Work and Contact pages
and detail pages for each project, set in an infinite dark violet void
filled with chrome and glass sculpture.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React 19 + TypeScript (strict)
- Tailwind CSS v4
- Motion for React (`motion/react`, `LazyMotion` + `m.*` only)
- Lucide icons
- `next/image` with AVIF/WebP output

Typography: Space Grotesk (display), Inter (body), JetBrains Mono (labels) and
Instrument Serif (the pinned brand statement), loaded via
`next/font/google`.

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
| `/` | Hero, pinned brand statement, ticker, featured work, services, principles, approach, about, statement, contact |
| `/work` | Full work index — project grid plus a compact index table |
| `/work/[slug]` | Project detail pages (statically generated from `src/lib/projects.ts`) |
| `/contact` | Standalone project enquiry page (same form as the home contact section) |
| `/api/contact` | Contact form delivery (webhook or Resend) |
| `/sitemap.xml`, `/robots.txt` | Generated from `NEXT_PUBLIC_SITE_URL` |

Content lives in `src/lib/`:

- `site.ts` — name, metadata, metadata line, navigation, CTA, contact email and social links (env-driven)
- `services.ts` — the five service categories
- `projects.ts` — selected projects (brand identity, packaging, campaigns, illustration, print)
- `principles.ts` — the nine studio principles shown in the tilted card wall
- `process.ts` — the four-stage approach
- `toolbox.ts` — tool names for the toolbox marquee
- `globe-dots.ts` — generated land-dot coordinates for the CSS globe (see below)

## Original artwork

Site visuals are original procedural renders created for Hollow Media — no
stock photography. Assets live in `public/assets/` as optimized WebP files and
are produced by the scripts in `scripts/` (project covers live in
`public/assets/projects/`):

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
- the /work index lists real selected projects rather than invented award wins.

## Design language

The layout follows a floating-pill navigation, full-bleed hero, capability
marquee ticker, pinned scroll-driven project deck, staggered service cards,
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

## Selected work

The home Work section is a pinned scroll-driven deck: each project card
advances from a stacked depth behind the lead card as you scroll, then exits
downward, matching the card-by-card effect of a horizontal case-study deck.
All 14 projects live in `src/lib/projects.ts` and also power `/work` and
`/work/[slug]`. Reduced-motion users get a static project grid instead of the
deck.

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
