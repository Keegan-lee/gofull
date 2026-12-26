# GoFull Monorepo

A pnpm + Turborepo monorepo powering **[gofullcrypto.com](https://gofullcrypto.com)** (multi-asset crypto) and **[gofullbitcoin.com](https://gofullbitcoin.com)** (Bitcoin-only). Owned by PalweFrancis Co. Inc. (Canada).

## Architecture

```
apps/
  gofullcrypto/     Next.js 16 App Router — multi-asset crypto brand
  gofullbitcoin/    Next.js 16 App Router — Bitcoin-only brand (distinct visual identity)
packages/
  blog/             Shared Sanity schemas, blog components, SEO/JSON-LD utilities, GROQ queries
scripts/
  seed.ts           Seed script for Canada partners and default CTAs
```

Both apps share `@gofull/blog` for schemas, components, and utilities but maintain completely independent visual brands, copy, and Sanity projects.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, Turbopack)
- **CMS:** Sanity v6 (embedded studio at `/studio`)
- **Styling:** Tailwind CSS v4
- **Monorepo:** pnpm workspaces + Turborepo
- **Language:** TypeScript (strict)

## Local Development

### Prerequisites

- Node.js 20+
- pnpm 10+
- [Doppler CLI](https://docs.doppler.com/docs/install-cli) (for the per-site scripts below)

### Setup

```bash
# Install dependencies
pnpm install

# Optional fallback without Doppler — copy env files and fill in tokens
cp apps/gofullcrypto/.env.example apps/gofullcrypto/.env.local
cp apps/gofullbitcoin/.env.example apps/gofullbitcoin/.env.local

# Start both apps in dev mode (no Doppler mapping; each app needs its own .env.local)
pnpm dev
```

GoFullCrypto runs on `http://localhost:7777`, GoFullBitcoin on `http://localhost:7778`.

### Local dev with Doppler

Both sites share Doppler project `gofull` / config `prd`. Secrets there are **site-prefixed**; `scripts/with-doppler-env.sh` maps them onto the unprefixed names the Next apps expect.

| Doppler (shared `prd` config) | Mapped for the app |
|---|---|
| `GOFULLCRYPTO_SANITY_PROJECT_ID` / `_DATASET` / `_READ_TOKEN` / `_WRITE_TOKEN` | `NEXT_PUBLIC_SANITY_*` / `SANITY_API_*` |
| `GOFULLCRYPTO_SANITY_REVALIDATE_SECRET` / `GOFULLBITCOIN_SANITY_REVALIDATE_SECRET` | `SANITY_REVALIDATE_SECRET` |
| `GOFULLBITCOIN_SANITY_PROJECT_ID` / `_DATASET` / `_READ_TOKEN` / `_WRITE_TOKEN` | same unprefixed names |

```bash
# One-time CLI setup
brew install dopplerhq/cli/doppler
doppler login

# Per-site scripts (wrapper → pnpm --filter …)
pnpm dev:crypto      # localhost:7777
pnpm dev:bitcoin     # localhost:7778
pnpm build:crypto
pnpm build:bitcoin
pnpm seed:crypto
pnpm seed:bitcoin
```

Run both sites side by side in two terminals (`pnpm dev:crypto` and `pnpm dev:bitcoin`). Each process maps only its own prefixed secrets.

**Why `--filter`, not `turbo`:** Turbo’s strict env mode drops `SANITY_API_READ_TOKEN` (and other non-`NEXT_PUBLIC_` secrets) unless they are allowlisted, so these scripts call `pnpm --filter <app> …` directly.

**`DOPPLER_TOKEN`:** If set, the Doppler CLI uses that service token instead of an interactive login — useful in CI or shared machines.

**`.env.local` fallback:** If the Doppler CLI is missing, the wrapper prints install/login instructions. You can still run each app with unprefixed vars in `apps/<site>/.env.local` (see `.env.example`).

**Vercel:** Deployments use the **unprefixed** names (`NEXT_PUBLIC_SANITY_PROJECT_ID`, etc.) as project env vars — not the Doppler site prefixes.

### Build

```bash
pnpm build      # Build all apps
pnpm lint       # Lint all apps
pnpm typecheck  # Type-check all apps
```

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID | Yes |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset (`production` or `dev`) | Yes |
| `SANITY_API_READ_TOKEN` | Sanity read token (for server-side queries) | Recommended |
| `SANITY_API_WRITE_TOKEN` | Sanity write token (seed script only) | For seeding |
| `SANITY_REVALIDATE_SECRET` | Signs the Sanity publish webhook that calls `/api/revalidate` | Production |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL | Yes |

Local Doppler names are the same keys with a `GOFULLCRYPTO_` or `GOFULLBITCOIN_` prefix (and `SANITY_READ_TOKEN` / `SANITY_WRITE_TOKEN` instead of `SANITY_API_*`). Vercel keeps the unprefixed names above.

### Sanity Projects

| Site | Project ID | Datasets |
|---|---|---|
| GoFullCrypto | `e4q5r5bt` | `production`, `dev` |
| GoFullBitcoin | `y0d5k4bx` | `production`, `dev` |

## Seeding Data

The seed script is site-aware. It creates, for one site, the Canada country, the five Canada partners, a default CTA with that site's copy, the pillar categories from `apps/<site>/src/lib/pillars.ts`, and the `siteSettings` document. It picks the site from `--site crypto|bitcoin`, or from the Sanity project ID when `--site` is omitted, and refuses to run if `--site` and the project ID disagree.

Writes use `createIfNotExists`, so documents that already exist (for example edits made in Studio) are left alone. Prefer the Doppler-backed scripts, and never run seeding in CI:

```bash
# Preview the exact documents without writing (no write token needed)
pnpm seed:crypto -- --dry-run
pnpm seed:bitcoin -- --dry-run

# Write
pnpm seed:crypto
pnpm seed:bitcoin

# Or manually (project/dataset fall back to NEXT_PUBLIC_SANITY_* when omitted)
SANITY_API_WRITE_TOKEN=<token> pnpm exec tsx scripts/seed.ts --site crypto --project e4q5r5bt --dataset production
SANITY_API_WRITE_TOKEN=<token> pnpm exec tsx scripts/seed.ts --site bitcoin --project y0d5k4bx --dataset production
```

### Seeded Partners (Canada)

| Partner | Kind | Affiliate URL | Bitcoin-only | Global |
|---|---|---|---|---|
| Shakepay | Exchange | `https://shakepay.me/r/YDI307F` | No | No |
| Bull Bitcoin | Exchange | none yet (left blank, hidden until a real link exists) | Yes | No |
| BitBox | Hardware wallet | `https://shiftcrypto.ch/bitbox02/?ref=WPrBlYP2lk` | No | Yes |
| Bitkey | Hardware wallet | none yet (left blank, hidden until a real link exists) | Yes | No |
| Koinly | Tax software | `https://koinly.io/?via=55587D0B` | No | Yes |

### Seeded Categories

| Site | Category slugs |
|---|---|
| GoFullCrypto | `start-here`, `buy-and-trade`, `hold-and-secure`, `use-it`, `track-and-report`, `wallets`, `comparisons` |
| GoFullBitcoin | `start`, `stack`, `hold-your-keys`, `live-on-it`, `keep-records`, `wallets`, `comparisons` |

## Vercel Setup

Deploy as two projects on the **Keegan-Lee** team:

### GoFullCrypto

1. Create a new Vercel project linked to this repo
2. Set **Root Directory** to `apps/gofullcrypto`
3. Add environment variables from `.env.example`
4. Deploy

### GoFullBitcoin

1. Create a new Vercel project linked to this repo
2. Set **Root Directory** to `apps/gofullbitcoin`
3. Add environment variables from `.env.example`
4. Deploy

## GoDaddy DNS Setup

For each domain, point DNS to Vercel:

### gofullcrypto.com

1. In GoDaddy DNS, add a CNAME record:
   - **Name:** `@` (or root)
   - **Value:** `cname.vercel-dns.com`
2. Add a CNAME for `www`:
   - **Name:** `www`
   - **Value:** `cname.vercel-dns.com`
3. In Vercel project settings → Domains, add `gofullcrypto.com` and `www.gofullcrypto.com`

### gofullbitcoin.com

Same steps as above, using `gofullbitcoin.com` and `www.gofullbitcoin.com`.

> **Note:** GoDaddy does not support CNAME at the apex for all setups. If CNAME flattening is unavailable, use an A record pointing to Vercel's IP (`76.76.21.21`) and an AAAA record for IPv6.

## Features

### Content OS / SEO-AEO-GEO

- **Live flag:** Posts must be published AND `live: true` to appear. Non-live posts return a real HTTP 404.
- **JSON-LD:** `BlogPosting`, `BreadcrumbList`, `FAQPage`, `Organization`, `ProfilePage` on relevant pages.
- **llms.txt:** Machine-readable site description at `/llms.txt`.
- **robots.txt:** Explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, etc.).
- **Sitemap:** Generated from live posts, categories with posts, and authors with posts.
- **RSS:** Blog feed at `/feed/blog`.
- **Tag pages:** `noindex` until 5+ live posts carry the tag.
- **data-track attributes:** On all CTAs and links for consent-gated analytics.

### Blog Components

- **TableOfContents:** Sticky sidebar TOC with IntersectionObserver tracking, extracted from PortableText headings.
- **PostSidebar:** Contextual CTA card, fully Sanity-driven.
- **BlogCTA:** Bottom-of-post "Next step" card, fully Sanity-driven.
- **AffiliateDisclosure:** Shown on posts with partner links, plus financial disclaimer.

### CTA Resolution

All CTAs are Sanity-driven (no hardcoded copy). Resolution chain:

1. **Post override** (`ctaOverride` reference)
2. **Category default** (`category.defaultCta` reference)
3. **Country default** (`country.defaultCta` reference)
4. **Site default** (CTA document with `isDefault: true`)

### Countries & Affiliates

- **Country resolution:** `post.primaryCountry` → URL prefix → `gf_country` cookie override → `x-vercel-ip-country` header → `CA`. `/go/[partner]` and the home page stack use the cookie, then the header, then `CA`.
- **Partner redirect:** `/go/[partner]` 302-redirects to the partner's affiliate URL for the visitor's country. It returns 404 only when the partner is missing, has no usable URL (missing, blank, `TODO_PLACEHOLDER`, or not absolute `https://`), is switched off for the visitor's country by a country override, or (on GoFullBitcoin) is not marked `bitcoinOnly`. Visitors from countries that are not mapped yet still redirect.

#### Country-by-country partners

Partners are rolled out one country at a time. Each `partner` document has:

| Field | Meaning |
|---|---|
| `affiliateUrl` | Default affiliate link, used when the visitor's country has no override. |
| `countries` | Countries this partner is set up for with the default link (currently Canada). |
| `globalAvailable` | True when the partner serves visitors worldwide, e.g. hardware wallets or global tax tools. |
| `countryOverrides[]` | Per-country settings: `country` (reference), optional `affiliateUrl` for that country, `enabled` (default true; false hides the partner and 404s its `/go` link there), and an internal `note`. |

To add a country: create its `country` document, then for each partner you want there either add it to `countries` (if the default link is right for that country) or add a `countryOverrides` entry with that country's affiliate link. Use `enabled: false` to keep a partner out of a country.

`/go/[partner]` picks the link in this order (`resolveGoRedirect` in `packages/blog/src/lib/partners.ts`):

1. A country override for the visitor's country: 404 if `enabled` is false, otherwise its URL if usable (`country-override`).
2. The default `affiliateUrl`, if usable. The match is `country` when the partner lists the visitor's country, `global` when it is `globalAvailable`, otherwise `fallback`.
3. Otherwise 404.

The redirect sends `X-Track-Event: outbound:<slug>;match=<matchType>;country=<CC>`.

The home page partner stack (`selectStackPartners`) shows partners set up for the visitor's country plus global partners. When no partner is set up for the visitor's country yet, it shows global partners plus the default-market (Canada) partners, with a note that says so. Each row lists "Global" or the countries the partner is set up for, so a fallback row never claims to serve the visitor's country.
- **Affiliate disclosure:** Automatic on posts with `partnerLinks`.
- **Disclosures page:** Financial/not-advice disclaimer at `/disclosures`.

### Cross-Linking

- Sister-site component and contextual links between GoFullCrypto and GoFullBitcoin.
- Organization JSON-LD `sameAs` / `relatedLink`.
- GoFullCrypto Bitcoin posts link to deeper GoFullBitcoin guides.
- GoFullBitcoin is Bitcoin-only: no GoFullCrypto link in its header, footer, homepage or `llms.txt`. It mentions "crypto" scarcely, only "as such" when explaining what bitcoin is not, and links to GoFullCrypto only transiently inside article prose for that kind of contrast. See `DESIGN.md`.

## Sanity Studio

Both apps embed Sanity Studio at `/studio`. Schemas are shared from `@gofull/blog`:

- `post`, `author`, `category`, `tag`
- `country`, `partner`, `cta`
- `siteSettings`

### Publishing refreshes the sites

Every Sanity fetch is tagged `sanity`. A webhook in each Sanity project (Manage > API > Webhooks, named "Revalidate Next.js cache") posts to `https://<site>/api/revalidate` on every create, update and delete in `production`. The route checks the signature against `SANITY_REVALIDATE_SECRET` and expires the tag, so pages, feeds, `llms.txt` and the sitemap show the change on their next request. The hourly revalidate is only a fallback if a webhook is missed.

The secret lives in Doppler (`GOFULLCRYPTO_` / `GOFULLBITCOIN_SANITY_REVALIDATE_SECRET`) and in each Vercel project. To rotate it, set a new value in Doppler, Vercel and the webhook, then redeploy.


## SEO, Social Cards, Sitemap & llms.txt Standards

- **Brand assets:** each app has `src/components/Shell/BrandMark.tsx`, `src/app/icon.svg`, `icon.png`, `apple-icon.png`, `favicon.ico`, `manifest.ts`, and logo files in `public/brand/` and `public/icons/`.
- **Social cards:** every page segment under `src/app/[locale]/` has `opengraph-image.tsx` and `twitter-image.tsx`. Cards are rendered by `packages/blog/src/og/card.tsx` (1200x630). Build metadata with `buildRootMetadata`, `buildPageMetadata` or `buildPostMetadata` from `@gofull/blog/lib/metadata`, and don't set `openGraph` by hand, because that drops the image files. When you add a new page segment, add both image files beside `page.tsx`.
- **Sitemap:** `src/app/sitemap.ts` calls `buildSitemapEntries` from `@gofull/blog/lib/sitemap`. `robots.txt` calls `buildRobotsTxt`. `/studio`, `/api` and `/go` are never listed.
- **llms.txt:** `src/app/[locale]/llms.txt/route.ts` calls `buildLlmsTxt` from `@gofull/blog/lib/llms`, which follows llmstxt.org and lists live guides from Sanity.
- **Verify:** run `pnpm verify:seo` before opening a PR. See `DESIGN.md` for the full standard.

## Languages

Both sites ship in English (default), French, Spanish and Hindi. Language only for now: regional content and services come later.

- **URLs:** English stays unprefixed (`/glossary`); the others live at `/fr`, `/es` and `/hi`. Every page is under `src/app/[locale]/`. `src/proxy.ts` uses `routeLocale` from `@gofull/blog/lib/localeProxy` to rewrite unprefixed paths to `/en` and 308 `/en/...` back. There is no redirect by browser language; the header, mobile menu and footer have a language menu that links to the same page in each language.
- **Site copy:** `src/content/{en,fr,es,hi}.ts`, typed by `src/content/types.ts`. Interface strings shared by both sites are in `packages/blog/src/lib/ui.ts`. Never pass the whole UI dictionary to a client component: it holds functions.
- **Glossary:** English is `src/lib/glossary.ts`; translations are `src/lib/glossary-i18n/{fr,es,hi}.ts`, keyed by the same slugs. `verify:seo` fails if a term is missing in any language. GoFullBitcoin translations stay Bitcoin-only (no "crypto", including क्रिप्टो).
- **CMS content:** posts carry `language` and `translationOf`; categories, CTAs and partners have per-language fields that fall back to English. Lists show English guides, marked "(In English)", until a language has its own; category pages with only English guides are noindexed. A guide URL in the wrong language redirects to its translation or the original.
- **Translating CMS content:** translations live in `scripts/cms-translations/` (`docs/<site>.json` for categories, CTAs, partners and authors; `posts/<site>/<slug>.<lang>.json` per post, with links written as `[text](markKey)`). `pnpm translate-cms:crypto -- --dry-run` (or `:bitcoin`) checks every block, link, FAQ and slug, then running it without `--dry-run` writes through Doppler. It fills empty fields only and never overwrites an existing translated post unless you pass `--replace`, so edits made in Studio are kept. Translated posts are written hidden (`live: false`), because a deploy without the i18n code would list them as English guides; after deploying, run `pnpm translate-cms:<site> -- --go-live`. A new English post needs its three translation files before the check passes.
- **Conventions:** Canadian French; neutral Latin American Spanish with "tú"; Hindi keeps the English loanwords people use (वॉलेट, एक्सचेंज). Hindi pages load Noto Sans/Serif Devanagari only on Hindi pages. Hindi social cards use the English card, because Satori cannot shape Devanagari.
