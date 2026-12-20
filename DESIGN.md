# DESIGN.md: going all in

Both sites answer one question: what would your life look like if you went all in on bitcoin, or on crypto? How do you do it, and which wallets and services do you use? Comparison guides, wallet guides and partner picks all sit under that question.

The pillar names below come from the theme, not from keyword data. They live in one file per app (`apps/<site>/src/lib/pillars.ts`) so they can be remapped once search data exists.

## The idea, per brand

**GoFullBitcoin: living on a bitcoin standard.** Going all in means bitcoin takes over how you save, get paid, hold and spend. That is one asset going deeper over time, so the site is organised as a path with five stages, from first buy to fully in. It is Bitcoin-only in copy and in the partners it shows.

**GoFullCrypto: setting up your whole crypto life.** Going all in means crypto becomes part of everyday money across several assets. Readers face many assets and tool types, so the site is organised by the jobs in a crypto life and by the stack of tools you'd run. A short numbered "Where to start" list gives first steps.

Using one structure for both would make the sites clones. They share a body face, a grid, component code and token names, so they still read as one publisher.

## 1. Rules (both sites)

### Refuse

- Gradients of any kind (backgrounds or text), glows, backdrop-blur, glass.
- Eyebrow labels above headings. A post's category link above its title is content and is allowed.
- Uppercase or letter-spaced labels.
- Middle-dot meta strings ("A · B").
- Arrows glued to link text ("Visit X →").
- Emoji or Unicode glyphs as icons.
- Equal three-column card grids as page structure, icon-tile grids, cards inside cards.
- One radius and one shadow on everything. Coloured side stripes on boxes.
- Monospace as decoration. Real code (for example `rel="sponsored"` on /disclosures) may use it.
- Tailwind stock palette classes for brand colour. Each app sets `--color-*: initial`, so the stock palette does not exist.
- Pure #000 or #fff outside the token block.
- `transition: all`, and image zoom on hover.
- Invented numbers, ratings, user counts, testimonials, lifestyle claims or "trusted by" claims.

### Do

- **Tokens.** Colours, fonts, radii and the page width are Tailwind v4 `@theme` tokens in each app's `src/app/globals.css`. Components use token utilities (`bg-paper`, `text-ink`, `text-link`, `border-rule`, `bg-brand`...). The shared package (`packages/blog`) carries no brand colours.
- **Shared token names.** `paper`, `surface`, `ink`, `ink-muted`, `rule`, `brand`, `brand-hover`, `on-brand`, `link`, `highlight`, `on-highlight`, `selection`, `on-selection`, `focus`. Fonts: `font-display`, `font-ui`, `font-serif`. Radii: `rounded-control` (4px), `rounded-panel` (8px), `rounded-image` (12px). Width: `max-w-page` (76rem).
- **Shared CSS.** `packages/blog/src/styles/blog.css` holds base rules, the focus ring, selection, the `btn`, `link`, `link-quiet` and `hero-enter` utilities, `.post-body` article styles and the TOC counters. Both apps import it, and both `@source` the package so Tailwind scans it.
- **Spacing scale.** 4, 8, 12, 16, 24, 32, 48, 72, 112px (Tailwind steps 1, 2, 3, 4, 6, 8, 12, 18, 28). Section gaps vary between 72 and 112px.
- **Shadows.** None. The only ring is the focus ring.
- **Type.** Body text is Source Serif 4 at 18px/1.65, with a measure of 65 to 75ch. Headings use `text-wrap: balance` and paragraphs `pretty`. Fonts load with `next/font/google`, only the weights used, exposed as CSS variables.
- **Contrast.** Body text is at least 4.5:1. Focus is a visible 2px ring in the brand colour. Selection is themed.
- **Layout.** Left-aligned, 12-column grid. No horizontal scroll at 320px, no `100vw`.
- **Hover.** One signal per element: an underline appears or the button background steps. Buttons move down 1px when pressed.
- **Motion.** One entrance on the home hero; everything else responds to the user. `prefers-reduced-motion` turns motion off.
- **Light only.** No `dark:` variants. Readers follow guides with an app or a hardware wallet in hand.
- **Numbering.** Only for real sequences: the Bitcoin path stages, the crypto "Where to start" steps, and guide sections.

### Copy

- Sentence case everywhere. Buttons say what happens ("Start the path", "See the stack", "Sign up with Shakepay", "Buy with Bull Bitcoin").
- No em dashes, exclamation marks or emoji.
- Banned words: unlock, seamless, effortless, elevate, empower, leverage, harness, robust, cutting-edge, game-changer, revolutionary, transformative, ecosystem, landscape, journey, delve, trusted source, world-class, financial freedom, "to the moon", "do your own research", HODL as decoration.
- No "not X, it's Y" contrasts, forced lists of three, punchy one-line closers or "Here's the thing".
- Active voice, "you" over "people", specific over vague. If a sentence could sit unchanged on another site, cut it or make it specific.
- "All in" is a commitment the reader chooses, never a promise. No claims about wealth, freedom, returns or a better life. No price targets, buy or sell advice, or "now is the time".
- Risk stays plain and visible:
  - Bitcoin: "Bitcoin's price can fall fast and you can lose money."
  - Crypto: "Crypto prices can fall fast and you can lose money."
  - Custody: "If you lose your keys or recovery words, you can lose your bitcoin." (or "your crypto"), wherever self-custody comes up.
- Affiliate honesty: "We earn a commission if you sign up through this link. It costs you nothing extra."
- Never add a factual claim that isn't already in the code or in Sanity.
- A Stop Slop skill for drafting copy is in `.cursor/skills/stop-slop/`.

## 2. GoFullBitcoin: living on a bitcoin standard

**Personality:** committed, calm, practical. The voice of someone who made the move and explains it plainly, including the risks and the work. It says "bitcoin", "sats" and "self-custody", and never calls its subject "crypto".

**Bitcoin-only ethos (editorial rule from Keegan, 19 December 2026)**

- GoFullBitcoin stays pure to a Bitcoin-only ethos. "Crypto" is close to a bad word in the Bitcoin space, so mention it scarcely, and only "as such" when explaining a distinction, for example what bitcoin is not designed for.
- No link to GoFullCrypto in the header, the footer, the homepage, `llms.txt` or any other site-wide chrome. GoFullBitcoin has no sister-site link.
- Link to GoFullCrypto only transiently, inside article prose, when contrasting a non-Bitcoin topic. For example: "Bitcoin doesn't do this; check out this other guide over here," or "Bitcoin wasn't designed for gambling and high-frequency YOLOing into coins."

**Type**

- Display: Bricolage Grotesque, 700 and 800.
- UI: Bricolage Grotesque 500.
- Body: Source Serif 4 (400, 600, italic).

**Tokens**

| Token | Value | Use |
|---|---|---|
| paper | #F7F3EC | page background |
| surface | #FCFAF6 | panels, notes |
| ink | #1F1B17 | text, footer background |
| ink-muted | #5B534B | secondary text (about 6.8:1 on paper) |
| rule | #DDD5C8 | hairlines |
| brand | #F7931A | fills only, with ink text on top (about 7.5:1) |
| link | #8A4700 | links (about 6.3:1 on paper) |

Orange alone is about 2:1 against paper, so the Bitcoin focus ring is 2px of orange directly on the element with a 2px ink ring outside it.

**Wordmark:** "GoFullBitcoin" as one lockup, with "Full" in the link colour.

**Home, in order**

1. Hero: H1 "What would your life look like if you went all in on bitcoin?", the site description as the lede, one button ("Start the path" to #path), and the risk line.
2. The path (#path): five numbered stages, each topped with an orange bar. Horizontal on desktop, vertical on mobile, no cards or icons. Each stage lists up to three guides from its mapped categories, or its description only.
   1. Start: your first buy
   2. Stack: buying regularly
   3. Hold your keys: self-custody
   4. Live on it: getting paid and spending
   5. Keep records: tax
3. The stack you'd use to go all in (#stack): partner rows grouped as Buy and stack, Hold your keys, Keep records. Only Bitcoin-only partners with an affiliate URL that serve the visitor's country appear.
4. Choosing what you'll use: comparison and wallet guides as list rows (hidden when empty).
5. Latest guides. There is no sister line and no link to GoFullCrypto.

**Navigation:** The path, Wallets, Comparisons, Stack, Disclosures. No sister-site link. Wallets and Comparisons go to their category when it exists, otherwise to /blog.

**Post page:** the TOC and the body sections are numbered with CSS counters, so heading ids don't change. The active TOC item is in the link colour and underlined. The category link above the title reads "Stage N of the path: {stage}" when the category maps to a stage.

## 3. GoFullCrypto: setting up your whole crypto life

**Personality:** curious, organised, even-handed. It explains trade-offs between services and assets, and says when something depends on the reader's situation.

**Type**

- Display: Familjen Grotesk, 600 and 700.
- UI: Familjen Grotesk 500.
- Body: Source Serif 4.

**Tokens**

| Token | Value | Use |
|---|---|---|
| paper | #F3F5F8 | page background |
| surface | #FBFCFD | panels, notes, text on brand |
| ink | #141A2E | text, footer background |
| ink-muted | #4B546B | secondary text |
| rule | #D6DBE4 | hairlines |
| brand | #3B2FD6 | links, buttons, focus (about 7.5:1 on paper) |
| highlight | #C9F24E | active TOC item and ::selection only, with ink text |

**Wordmark:** "GoFullCrypto" as one lockup, with "Full" in the brand colour.

**Home, in order**

1. Hero: H1 "What would your life look like if you went all in on crypto?", the site description as the lede, one button ("See the stack" to #stack), and the risk line.
2. Your crypto life, by what you're doing (#areas): a ruled two-by-two (one column on mobile) of Buy and trade, Hold and secure, Use it, and Track and report. Each area has a short line and up to three guides.
3. The stack you'd use to go all in (#stack): Exchange, Hardware wallet, Tax. Only partners with an affiliate URL that serve the visitor's country appear.
4. Where to start (#start): three numbered steps (open an account, secure a wallet, keep records for tax), each linking to a matching guide when one exists.
5. Choosing between services: comparison guides (hidden when empty).
6. Latest guides.
7. Sister line: "Bitcoin only? GoFullBitcoin."

**Navigation:** Start here (#start), Wallets, Comparisons, Stack, Disclosures, then "Bitcoin only? GoFullBitcoin".

**Post page:** same structure as Bitcoin with crypto tokens. The TOC is not numbered, and its active item gets the lime highlight.

## Shared structure

- **Header:** solid paper, 60px, sticky, bottom rule, no blur. Below `lg` the links fold into a native `<details>` menu.
- **Footer:** ink background, paper text. One sentence, one row of links (Guides, Disclosures, RSS, llms.txt, plus the sister site on GoFullCrypto only), then the © line. GoFullBitcoin's footer has no sister-site link.
- **Lists:** guides appear as ruled list rows (date column, title, excerpt, category), never as card grids. On the blog index and category pages, the first row shows its cover.
- **Post page:** breadcrumb, category link, H1, serif lede, "By {name}. Updated {date}.", cover, affiliate note, then TOC 15rem | body | rail 18rem from `xl`. Between `lg` and `xl` the page is body and rail, and below `lg` a single column. FAQ heading: "Questions people ask".
- **Dates:** "12 March 2026" (en-CA month names, day first), always in a `<time dateTime>`.
- **Empty states:** "No guides here yet." The 404 says "That page doesn't exist." and links to the guides and home.

## Pillar-to-category slugs (assumed, not yet in Sanity)

| Site | Section | Category slugs |
|---|---|---|
| Bitcoin | Stage 1, Start | `start` |
| Bitcoin | Stage 2, Stack | `stack` |
| Bitcoin | Stage 3, Hold your keys | `hold-your-keys`, `wallets` |
| Bitcoin | Stage 4, Live on it | `live-on-it` |
| Bitcoin | Stage 5, Keep records | `keep-records` |
| Bitcoin | Wallets nav, "Choosing what you'll use" | `wallets`, `comparisons` |
| Crypto | Buy and trade | `buy-and-trade` |
| Crypto | Hold and secure | `hold-and-secure`, `wallets` |
| Crypto | Use it | `use-it` |
| Crypto | Track and report | `track-and-report` |
| Crypto | Where to start, steps 1 to 3 | `start-here` first, then the matching area |
| Crypto | Wallets nav, Comparisons | `wallets`, `comparisons` |


## Brand marks, icons and social cards

**Brand marks.** Each site has its own mark, drawn as SVG in `apps/<site>/src/components/Shell/BrandMark.tsx` and saved as `public/brand/mark.svg`.

- GoFullCrypto: a geometric G in surface white (#FBFCFD) on an indigo (#3B2FD6) rounded tile.
- GoFullBitcoin: a block-cut B with the two Bitcoin strokes, Bitcoin orange (#F7931A) on ink (#1F1B17). It is Bitcoin-only artwork; no altcoin marks appear on GoFullBitcoin.

The header lockup is the mark beside the wordmark (`Wordmark.tsx`). The same artwork ships as `src/app/icon.svg`, `src/app/icon.png` (512x512), `src/app/apple-icon.png` (180x180, square corners), `src/app/favicon.ico` (16, 32 and 48), `src/app/manifest.ts`, and `public/icons/` plus `public/brand/` (`logo.png` lockup, used by JSON-LD `Organization.logo`).

**Social cards.** Every page gets `og:image` and `twitter:image` with `twitter:card = summary_large_image`.

- One renderer, `packages/blog/src/og/card.tsx`, draws a 1200x630 card in each site's palette: mark and wordmark at the top, the title, the excerpt, a short brand bar, and a footer with the category and author on the left and the domain on the right. Sentence case, no gradients, no uppercase labels.
- Each page segment has `opengraph-image.tsx` and `twitter-image.tsx`: the root (home and 404), `/blog`, `/disclosures`, `/blog/[slug]` (posts and category hubs), `/blog/authors/[slug]` and `/blog/tag/[slug]`. A new page segment must add both files next to its `page.tsx`.
- Metadata comes from `packages/blog/src/lib/metadata.ts`: `buildRootMetadata` in `layout.tsx`, and `buildPageMetadata` / `buildPostMetadata` in pages. Pages leave `images` unset so Next.js attaches the segment's image files. A page that hand-rolls an `openGraph` object drops the image, so don't.
- `/og/default.png` is the stable default card URL used by the root metadata.
- Card fonts are static TTFs in `apps/<site>/src/og/fonts`, bundled through `outputFileTracingIncludes`.

**Sitemap and llms.txt.**

- `sitemap.ts` and `robots.txt` in both apps call `buildSitemapEntries` and `buildRobotsTxt` (`packages/blog/src/lib/sitemap.ts`). The sitemap lists `/`, `/blog`, `/disclosures`, every live post with its newest date, categories and authors with live posts, and the RSS feed. It never lists `/studio`, `/api` or `/go`. robots.txt disallows `/studio`, `/api/` and `/go/` and points at `/sitemap.xml`.
- `llms.txt` follows llmstxt.org: H1 site name, a blockquote summary, main pages, the site's pillars, every live guide from Sanity grouped by category, policies, and discovery links. Built by `buildLlmsTxt` (`packages/blog/src/lib/llms.ts`). GoFullBitcoin's file has no "crypto" and no GoFullCrypto link.

**Check.** `pnpm verify:seo` fails when a brand or icon file is missing or the wrong size, a page segment lacks its OG or Twitter image, a page hand-rolls `openGraph`, a route skips the shared builders, the builders misbehave, or GoFullBitcoin's chrome, cards or `llms.txt` mention "crypto" or GoFullCrypto.
