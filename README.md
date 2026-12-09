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

GoFullCrypto runs on `http://localhost:3000`, GoFullBitcoin on `http://localhost:3001`.

### Local dev with Doppler

Both sites share Doppler project `gofull` / config `prd`. Secrets there are **site-prefixed**; `scripts/with-doppler-env.sh` maps them onto the unprefixed names the Next apps expect.

| Doppler (shared `prd` config) | Mapped for the app |
|---|---|
| `GOFULLCRYPTO_SANITY_PROJECT_ID` / `_DATASET` / `_READ_TOKEN` / `_WRITE_TOKEN` | `NEXT_PUBLIC_SANITY_*` / `SANITY_API_*` |
| `GOFULLBITCOIN_SANITY_PROJECT_ID` / `_DATASET` / `_READ_TOKEN` / `_WRITE_TOKEN` | same unprefixed names |

```bash
# One-time CLI setup
brew install dopplerhq/cli/doppler
doppler login

# Per-site scripts (wrapper → pnpm --filter …)
pnpm dev:crypto      # localhost:3000
pnpm dev:bitcoin     # localhost:3001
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
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL | Yes |

Local Doppler names are the same keys with a `GOFULLCRYPTO_` or `GOFULLBITCOIN_` prefix (and `SANITY_READ_TOKEN` / `SANITY_WRITE_TOKEN` instead of `SANITY_API_*`). Vercel keeps the unprefixed names above.

### Sanity Projects

| Site | Project ID | Datasets |
|---|---|---|
| GoFullCrypto | `e4q5r5bt` | `production`, `dev` |
| GoFullBitcoin | `y0d5k4bx` | `production`, `dev` |

## Seeding Data

The seed script creates Canada-specific partners, a default CTA, and the country document. Prefer the Doppler-backed scripts — never run seeding in CI:

```bash
pnpm seed:crypto
pnpm seed:bitcoin

# Or manually (project/dataset fall back to NEXT_PUBLIC_SANITY_* when omitted)
SANITY_API_WRITE_TOKEN=<token> pnpm exec tsx scripts/seed.ts --project e4q5r5bt --dataset production
SANITY_API_WRITE_TOKEN=<token> pnpm exec tsx scripts/seed.ts --project y0d5k4bx --dataset production

# Dry run (no changes)
SANITY_API_WRITE_TOKEN=<token> pnpm exec tsx scripts/seed.ts --project e4q5r5bt --dataset dev --dry-run
```

### Seeded Partners (Canada)

| Partner | Kind | Affiliate URL | Bitcoin-only |
|---|---|---|---|
| Shakepay | Exchange | `https://shakepay.me/r/YDI307F` | No |
| Bull Bitcoin | Exchange | TODO placeholder | Yes |
| BitBox | Hardware wallet | `https://shiftcrypto.ch/bitbox02/?ref=WPrBlYP2lk` | No |
| Bitkey | Hardware wallet | TODO placeholder | Yes |
| Koinly | Tax software | `https://koinly.io/?via=55587D0B` | No |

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

- **Country resolution:** `post.primaryCountry` → URL prefix → `x-vercel-ip-country` header → cookie override.
- **Partner redirect:** `/go/[partner]` resolves the affiliate URL and redirects with `rel="sponsored nofollow noopener"`.
- **Affiliate disclosure:** Automatic on posts with `partnerLinks`.
- **Disclosures page:** Financial/not-advice disclaimer at `/disclosures`.

### Cross-Linking

- Sister-site component and contextual links between GoFullCrypto and GoFullBitcoin.
- Organization JSON-LD `sameAs` / `relatedLink`.
- GoFullCrypto Bitcoin posts link to deeper GoFullBitcoin guides.
- GoFullBitcoin links to GoFullCrypto only for non-promotional content (tax/general guides).

## Sanity Studio

Both apps embed Sanity Studio at `/studio`. Schemas are shared from `@gofull/blog`:

- `post`, `author`, `category`, `tag`
- `country`, `partner`, `cta`
- `siteSettings`
