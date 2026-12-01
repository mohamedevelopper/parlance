# PARLANCE website

Marketing site, free learning tools and blog for **PARLANCE — From Words to Real Conversations.**
Live domain: **parlancego.com** (canonical, non-www).

Built with Next.js 16 (App Router, Cache Components, static generation), React 19, TypeScript, Tailwind CSS 4, Motion, Lucide and Zod. No database, no paid AI service.

## Commands

```bash
npm install          # install dependencies
npm run dev          # development server on http://localhost:3000
npm run build        # production build (must pass before deploying)
npm start            # serve the production build locally
npm run check        # typecheck + lint + unit tests
npm test             # unit tests only (Vitest)
```

Node.js 20.9 or newer.

## What is in the site

| Area | Where |
|---|---|
| Locales `/en` (default), `/fr`, `/ar` (right-to-left) | `src/config/locales.ts`, routing in `src/proxy.ts`, texts in `src/dictionaries/{en,fr,ar}/` |
| Brand, domain, slogans, contact, publisher, socials | `src/config/site.ts` |
| Apps (status, store links, screenshots, facts) | `src/config/products.ts` |
| Navigation | `src/config/navigation.ts` |
| Optional services | `src/config/features.ts` + environment variables |
| Pages | `src/app/[lang]/…` — home, languages, apps/french, apps/english, methodology, features, demo, levels (+ a1…c2), blog (+ 15 articles), resources (+ 10 tools), about, contact, download, support, privacy, terms, cookies, 404 and error pages |
| Articles | `src/content/blog/*.ts` (typed blocks, see `src/types/content.ts`) |
| Interactive demo | `src/components/learning/demo.tsx`, rules in `src/lib/answer-check.ts`, exercises in `src/content/demo.ts` |
| Free tools | `src/components/learning/tools/*`, data in `src/content/resources/*` |
| SEO | `src/lib/seo.ts` (canonical, hreflang, Open Graph, JSON-LD), `src/app/sitemap.ts`, `src/app/robots.ts`, `public/og.png` |
| Security headers, CSP, www redirect | `next.config.ts` |

**Changing the brand or domain:** edit `src/config/site.ts` (and `NEXT_PUBLIC_SITE_URL`). Metadata, sitemap, structured data, legal pages and the footer follow.

**Adding a website language:** add it to `src/config/locales.ts`, create `src/dictionaries/<code>/` with the same structure as `en` (TypeScript and `npm test` check the structure and placeholders), and register it in `src/dictionaries/index.ts`.

**Adding a language app:** add an entry in `src/config/products.ts`. With `hasPage: true` it gets `/apps/<slug>` from the shared template; add its texts under `pages.product.<slug>` in every dictionary.

**Releasing an app:** set `status: 'released'` and the verified `storeUrls` in `src/config/products.ts`. Store buttons and desktop QR codes appear only then (a test enforces it).

## Honesty rules built into the content

- Only PARLANCE Français exists; it is shown as *coming soon* (built, in testing, not on the stores). PARLANCE English and the other languages are *planned*.
- Metrics come from the real app: 192 lessons A1–B2, C1 planned, 933 verbs, 11 tenses and moods, 23 verb groups. No user counts, ratings, reviews or testimonials.
- Screenshots in `public/screenshots/` are real screens of the PARLANCE Français app, captured from its web build at phone size (interface in French).
- Articles are in English for now; on `/fr` and `/ar` they show a notice and their canonical URL points to the English page.

## Before publishing — replace or confirm

1. **Legal pages** (`src/dictionaries/*/legal.ts`): drafts written from what the site and the app actually do. Have them reviewed by a legal professional. Fill in `publisher.name` and `publisher.address` in `src/config/site.ts`, and the governing-law country in the Terms (`[country — to be completed]` in each language).
2. **Demo illustrations** (`src/components/learning/scene.tsx`): simplified pictograms used as placeholders. Replace with licensed photographs if you want photo scenes; the component API stays the same.
3. **Social links** (`src/config/site.ts → social`): empty on purpose; add only real profiles.
4. **Store links** stay empty until the apps are published.
5. **`public/app-ads.txt`**: paste the line given by AdMob.
6. **Minimum OS versions** on the French product page are "to be confirmed on release".

## Contact form and launch notifications

Both forms validate on the server (`src/app/[lang]/contact/actions.ts`, schemas in `src/lib/forms.ts`), reject bots with a honeypot field and a minimum fill time, and rate-limit by IP address (in-memory, per server instance: `src/lib/rate-limit.ts`).

Email is sent through the Resend HTTP API (`src/services/email.ts`) when `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set. **Without them, the forms do not pretend to send anything**: they show an honest message with a `mailto:` link to parlancego@gmail.com.

Setup: create a Resend account → verify the domain parlancego.com (add the DNS records Resend gives you) → create an API key → set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` in Vercel. For a stricter shared rate limit across instances, replace `rateLimit` with a store such as Upstash Redis.

## Deploying on Vercel

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel: **Add New → Project**, import the repository. Framework preset: Next.js (detected). No build settings to change.
3. Add the environment variables from `.env.example` that you use.
4. Deploy. Every push to the main branch redeploys; pull requests get preview URLs.

Note: Vercel's free Hobby plan is for non-commercial use. A site promoting an app with ads is commercial, so the Pro plan is the appropriate one. Any Node.js host that runs `next start` also works.

### Domain and DNS (parlancego.com)

1. Vercel → Project → **Settings → Domains** → add `parlancego.com`, then `www.parlancego.com`, and set **www to redirect to parlancego.com** (canonical non-www; `next.config.ts` also redirects www as a safety net).
2. At your DNS provider (registrar or Cloudflare):
   - `A` record for `@` → the IP Vercel shows in the dashboard.
   - `CNAME` record for `www` → the target Vercel shows.
   - If DNS is on Cloudflare, set these records to **DNS only** (grey cloud) so Vercel can issue the HTTPS certificate.
   - Keep your e-mail records (MX, SPF/TXT, Resend DKIM) — do not delete them.
3. HTTPS certificates are issued automatically once DNS resolves.

The mobile app links to `https://parlancego.com/privacy.html`; the proxy redirects it permanently to `/fr/privacy`.

## Analytics (optional)

- **Google Analytics 4:** create a GA4 property → copy the measurement ID → set `NEXT_PUBLIC_GA_ID`. GA loads only after the visitor accepts the cookie banner; the Cookie Policy page lets them change their choice. Events: `download_click`, `language_select`, `demo_complete`, `resource_use`, `article_read`, `contact_submit`, `notify_submit`. Typed or spoken answers are never sent.
- **Vercel Web Analytics:** enable it in the Vercel project → set `NEXT_PUBLIC_VERCEL_ANALYTICS=1`. Cookieless.

## Google Search Console and sitemap

1. search.google.com/search-console → **Add property** → *Domain* `parlancego.com` (verify with a DNS TXT record) — or *URL prefix* `https://parlancego.com` and set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to the HTML-tag code.
2. **Sitemaps** → submit `https://parlancego.com/sitemap.xml`. It lists every page in every language with hreflang alternates.
3. `robots.txt` is generated at `/robots.txt`.

## Technical decisions

- **Locale routing with `src/proxy.ts`** (Next 16's renamed middleware): unprefixed URLs redirect to the visitor's `Accept-Language` match, English by default.
- **Content as typed TypeScript**, not Markdown parsed at build time: everything is type-checked and statically prerendered under Cache Components.
- **CSP allows inline scripts** because pages are static (a nonce would force dynamic rendering). All other sources are restricted to the site's own origin, plus Google Analytics when enabled.
- **Browser speech only**: audio uses `speechSynthesis`; pronunciation practice uses the browser's speech recognition when available, after a click, with a privacy notice and a typed fallback.
- **Fonts** (Inter, Manrope, Noto Sans Arabic) are self-hosted by `next/font`; no runtime requests to Google Fonts.
