# HR Pivot Works — website

Redesign of [hrpivotworks.com](https://hrpivotworks.com) as a standalone Next.js site.
Copy comes from the live site (captured 30 November 2026). Colours, type and logo use follow the
Logo Review & Usage Guide and the Social Media Kit.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, all pages prerendered
npm run lint
```

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, GSAP.

## Structure

```
src/
  app/                        one folder per page
    page.tsx                  home
    about/  services/  services/[slug]/  how-i-work/  who-i-work-with/
    partners-and-advisors/  testimonials/  insights/  insights/[slug]/  contact/
    privacy-policy/  terms-and-conditions/  disclaimer/  cookies/
    layout.tsx  globals.css  not-found.tsx
    sitemap.ts  robots.ts  manifest.ts
    favicon.ico  icon.png  apple-icon.png  opengraph-image.png  twitter-image.png
  components/
    iso/                      isometric illustration kit (iso.tsx) and spot scenes (Spot.tsx)
    sections/                 hero figure, shared sections, FAQ, forms
    site/                     header, footer, logo, scroll motion, small UI pieces
  content/                    all copy as data: site.ts, services.ts, posts.json, legal.json
  lib/seo.ts                  metadata helper and JSON-LD builders
public/
  brand/                      logo set (see below)
  people/                     portraits
  images/                     still-life photography (generated with fal.ai FLUX 1.1 Pro)
  images/covers/              one cover photograph per article, named by slug
```

To edit copy, change `src/content/*`. Pages read from there.

## Logo files (`public/brand`)

| File | Use |
|---|---|
| `logo-primary-color.png` | Stacked lockup with descriptor. Light backgrounds, large first-touch placements. |
| `logo-primary-white.png` / `-black.png` | Same lockup, solid white for dark fields, solid black for one-ink print. |
| `logo-compact-color.png` | Symbol + name. Header, email signature, slide footers. |
| `logo-compact-white.png` / `-black.png` | Compact, reversed and one-ink. |
| `symbol-color.png` / `-navy` / `-white` / `-black` | Standalone symbol. Avatars, tight spaces. |
| `icon-192.png` `icon-512.png` `icon-maskable-512.png` | Web app manifest icons. |
| `avatar-social.png` | Square avatar with padding for LinkedIn and X. |

Favicon (`src/app/favicon.ico`, 16/32/48) and `icon.png` use the simplified white symbol on navy.
These are derived from the supplied PNG, as the logo guide notes. Replace with vector artwork when it exists.

## Design system

- **Colour**: navy `#01274E`, teal `#0396A8`, blue `#3E95CB`, pale cyan `#AAEBED`, violet `#9772CC`,
  each with the guide's shade scale. Tokens live in the `@theme` block of `globals.css`.
  Teal 600 is the only action colour. Text uses step 600 or darker.
- **Type**: Schibsted Grotesk (medium, tight tracking) for headlines and quotes, Instrument Sans
  for everything else. One phrase per headline is picked out in teal.
- **Imagery**: still-life photography in the navy and teal grade carries most pages.
  Isometric illustration is kept for three places only: the home hero, the six steps on
  How I Work, and the 404 page. It comes from one kit (true 30° projection, one hairline
  weight, one accent), placed through `pt()` so every figure shares angle and scale.
- **Motion**: one orchestrated moment (the hero figure) and three quiet behaviours elsewhere:
  fade-and-rise reveals, line drawing on illustrations, and a word-by-word statement.
  All of it switches off under `prefers-reduced-motion`. The hero loop has a pause button.

## SEO

- Per-page title, description, canonical, Open Graph and Twitter cards (`lib/seo.ts`)
- JSON-LD: ProfessionalService, WebSite, Person, Service, FAQPage, HowTo, Blog, BlogPosting, BreadcrumbList
- `sitemap.xml`, `robots.txt`, web manifest
- Permanent redirects from every old WordPress URL (`next.config.ts`)
- Every page is prerendered to static HTML

## Before launch

- **Forms**: set `NEXT_PUBLIC_FORM_ENDPOINT` to a form service or CRM webhook. Until then the contact
  and newsletter forms open a pre-filled email to Prue.
- **Legal copy**: the privacy policy is carried over as written. It names both "Inc." and "LLC" and a
  different contact email. Have it reviewed.
- **Service pages**: five of the seven services had one paragraph on the old site. Their pages are
  built from that copy and would benefit from more detail from Prue.
- **Analytics and cookie consent** are not installed.
