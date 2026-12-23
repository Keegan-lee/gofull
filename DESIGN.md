# DESIGN.md: going all in

Both sites answer one question: what would your life look like if you went all in on bitcoin, or on crypto? How do you do it, and which wallets and services do you use? Comparison guides, wallet guides and partner picks all sit under that question.

The pillar names below come from the theme, not from keyword data. They live in one file per app (`apps/<site>/src/lib/pillars.ts`) so they can be remapped once search data exists.

## The idea, per brand

**GoFullBitcoin: living on a bitcoin standard.** Going all in means bitcoin takes over how you save, get paid, hold and spend. That is one asset going deeper over time, so the site is organised as a path with five stages, from first buy to fully in. It is Bitcoin-only in copy and in the partners it shows.

**GoFullCrypto: setting up your whole crypto life.** Going all in means crypto becomes part of everyday money across several assets. Readers face many assets and tool types, so the site is organised by the jobs in a crypto life and by the stack of tools you'd run. A short numbered "Where to start" list gives first steps.

Using one structure for both would make the sites clones. They share a mark, a body face, a grid, component code and token names, so they still read as one publisher.

## The design idea: things fill up

"Going full" is drawn, not described. The same gesture runs through the mark, the motion and the layout:

- **The mark** is a ring that is open at one side, with a solid disc inside and a bar that joins the disc to the ring's edge (the Full G). The disc is the full part.
- **The hero mark fills on load.** On GoFullBitcoin the level rises in five steps, one per stage of the path. On GoFullCrypto the four quarters fill in turn, one per area of a crypto life. Then the bar locks in. On GoFullBitcoin the bar instead comes out at about 45 degrees, over the top end of the ring, and the Bitcoin sign appears in the full disc. Then the disc, bar and sign sweep anticlockwise the rest of the way round and settle with the bar pointing east.
- **The path and the start steps fill as you scroll.** A line runs through the numbered nodes and fills in the brand colour as the section moves through the viewport; each node fills when the line reaches it.
- **The header fills as you read.** A 3px brand line along the header's bottom edge tracks scroll position on every page.

Nothing else animates for show. If a new effect does not express filling up, leave it out.

## 1. Rules (both sites)

### Refuse

- Gradients of any kind (backgrounds or text), glows, backdrop-blur, glass.
- Eyebrow labels above headings. A post's category chip above its title is content and is allowed.
- Uppercase or letter-spaced labels.
- Middle-dot meta strings ("A · B").
- Arrows glued to link text ("Visit X →").
- Emoji or Unicode glyphs as icons. Icons are drawn SVG (the Full G family, partner logos, asset icons).
- Equal three-column card grids as page structure, icon-tile grids, cards inside cards.
- Coloured side stripes on boxes. The one exception is the post-body blockquote, which has a brand rule on its left.
- Shadows other than `shadow-lift`, and `shadow-lift` anywhere other than cards that lift on hover and the post sidebar card.
- Monospace as decoration. Real code (for example `rel="sponsored"` on /disclosures) may use it.
- Tailwind stock palette classes for brand colour. Each app sets `--color-*: initial`, so the stock palette does not exist.
- Pure #000 or #fff outside the token block.
- `transition: all`, and image zoom on hover.
- JavaScript animation libraries. Motion is CSS only.
- Invented numbers, ratings, user counts, testimonials, lifestyle claims or "trusted by" claims.

### Do

- **Tokens.** Colours, fonts, radii, shadows and the page width are Tailwind v4 `@theme` tokens in each app's `src/app/globals.css`. Components use token utilities (`bg-paper`, `text-ink`, `text-link`, `border-rule`, `bg-brand`, `bg-night`...). The shared package (`packages/blog`) carries no brand colours.
- **Shared token names.**
  - Light: `paper`, `surface`, `sunk`, `ink`, `ink-muted`, `rule`, `brand`, `brand-hover`, `on-brand`, `link`, `highlight`, `on-highlight`, `selection`, `on-selection`, `focus`.
  - Night: `night`, `night-raised`, `on-night`, `on-night-muted`, `night-rule`, `brand-on-night`.
  - Fonts: `font-display`, `font-ui`, `font-serif`.
  - Radii: `rounded-control`, `rounded-chip`, `rounded-panel`, `rounded-image` (values differ per site, see below).
  - Shadow: `shadow-lift`. Width: `max-w-page` (78rem). Header: `--header-height` (64px).
- **Shared CSS.** `packages/blog/src/styles/blog.css` holds base rules, the focus ring, selection, and these utilities:
  - `display` (display face, tight tracking, balanced wrap);
  - `btn`, `btn-ghost`, `btn-sm`, `link`, `link-quiet`, `chip`;
  - `card-link` (a `data-card-link` anchor covers its card, so the whole row or card is one target);
  - `on-night` (flips the link colour and node ground for night bands);
  - `lift` (hover lift with `shadow-lift`);
  - `hero-enter` (staggered with `--i`), `reveal` (view-timeline entrance);
  - `fill-track`, `node` and `scroll-progress` (the filling motion);
  - the Full G keyframes, `.post-body` article styles and the TOC counters.
  Both apps import it and `@source` the package so Tailwind scans it.
- **Spacing scale.** 4, 8, 12, 16, 24, 32, 48, 72, 112px (Tailwind steps 1, 2, 3, 4, 6, 8, 12, 18, 28). Section gaps vary between 72 and 112px.
- **Night bands.** One night band per home page carries the numbered sequence (the Bitcoin path, the crypto start steps), and the footer is night on every page. Use `on-night` on the band so links and nodes pick up the night colours. No other dark sections.
- **Type.** Body text is Source Serif 4 at 18px/1.65, with a measure of 65 to 75ch. Display headings use the `display` utility with `clamp()` sizes; headings use `text-wrap: balance` and paragraphs `pretty`. Fonts load with `next/font/google`, only the weights used, exposed as CSS variables.
- **Contrast.** Body text is at least 4.5:1 on both light and night grounds (the lowest pair in either palette is 5.1:1). Focus is a visible 2px ring. Selection is themed.
- **Layout.** Left-aligned, 12-column grid. No horizontal scroll at 320px, no `100vw`.
- **Hover.** One signal per element: an underline appears, a button background steps and lifts 1px, a row takes the surface colour, or a card lifts. Buttons move back down when pressed.
- **Motion.** CSS only, with `animation-timeline: view()` and `scroll(root)` inside `@supports`. Browsers without scroll timelines show the finished state. `prefers-reduced-motion` turns all of it off and shows the finished state.
- **Light pages.** No `dark:` variants. Readers follow guides with an app or a hardware wallet in hand.
- **Numbering.** Only for real sequences: the Bitcoin path stages, the crypto "Where to start" steps, and Bitcoin guide sections.
- **Reading time.** Post meta ends with "{n} min read." from `readingMinutes()` (230 words a minute, at least 1).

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
- UI: Instrument Sans, 400, 500 and 600.
- Body: Source Serif 4 (400, 600, italic).

**Tokens**

| Token | Value | Use |
|---|---|---|
| paper | #F5EFE6 | page background |
| surface | #FBF8F3 | panels, cards, row hover |
| sunk | #ECE4D7 | recessed panels, empty quarters |
| ink | #1C1814 | text, the mark's ring |
| ink-muted | #5E554B | secondary text |
| rule | #DDD3C4 | hairlines |
| brand | #F7931A | fills only, with ink text on top |
| brand-hover | #FFA53D | button hover |
| link | #8A4700 | links |
| highlight | #FDE3C0 | affiliate notes, fallback notes |
| night | #17130F | path band, footer |
| night-raised | #241D17 | panels on night |
| on-night | #F5EFE6 | text on night |
| on-night-muted | #BDB1A1 | secondary text on night |
| night-rule | #3B3128 | hairlines and the unfilled track on night |
| brand-on-night | #F7931A | nodes and fill on night |

Orange alone is about 2:1 against paper, so it is never text on paper. The focus ring is 2px of orange directly on the element with a 2px ink ring outside it.

**Radii:** pills. `control` and `chip` 999px, `panel` 20px, `image` 16px.

**Wordmark:** the Full G (ink ring, orange fill) beside "GoFull₿itcoin" in Bricolage 800. The B of Bitcoin is the Bitcoin sign (U+20BF, Bricolage's own glyph) in orange. It is the only colour inside the name. The rest of "Bitcoin" stays ink, because a whole orange word would be about 2:1 on paper. Screen readers get "GoFullBitcoin" (`SiteName.tsx`). The lockups, `logo.png` and the social cards draw the name the same way.

**Home, in order**

1. Hero: H1 "What would your life look like if you went all in on bitcoin?", the site description as the lede, "Start the path" (to #path) and "Read the guides", the risk line, and the hero Full G filling in five steps, then the Bitcoin sign and one turn of the core (`FullMarkHero bitcoin`). On mobile the mark sits small above the H1.
2. The path (#path), on night: five numbered nodes on a fill track (vertical on mobile, horizontal from `lg`). Each stage lists up to three guides from its mapped categories, or its description only. No cards or icons.
   1. Start: your first buy
   2. Stack: buying regularly
   3. Hold your keys: self-custody
   4. Live on it: getting paid and spending
   5. Keep records: tax
3. The stack you'd use to go all in (#stack): partner cards grouped as Buy and stack, Hold your keys, Keep records, each group noting its stage of the path. Only Bitcoin-only partners with an affiliate URL that serve the visitor's country appear.
4. Choosing what you'll use: comparison and wallet guides as list rows (hidden when empty).
5. Latest guides, the first one as a lead item. There is no sister line and no link to GoFullCrypto.

**Navigation:** The path, Wallets, Comparisons, Stack, Glossary, Disclosures, and a "Start the path" button. No sister-site link. Wallets and Comparisons go to their category when it exists, otherwise to /blog.

**Post page:** the TOC and the body sections are numbered with CSS counters, so heading ids don't change. Section numbers sit in orange circles. The active TOC item is in the link colour with a brand bar on the TOC rail. The category chip above the title reads "Stage N of the path: {stage}" when the category maps to a stage.

## 3. GoFullCrypto: setting up your whole crypto life

**Personality:** curious, organised, even-handed. It explains trade-offs between services and assets, and says when something depends on the reader's situation.

**Type**

- Display and UI: Familjen Grotesk, 500 to 700. The font stops at 700, so never use `font-extrabold`.
- Body: Source Serif 4.

**Tokens**

| Token | Value | Use |
|---|---|---|
| paper | #EFF2EF | page background |
| surface | #F8FAF8 | panels, cards, text on brand |
| sunk | #E2E8E3 | recessed panels, sister panel |
| ink | #0F1A17 | text, the mark's ring |
| ink-muted | #4A5752 | secondary text |
| rule | #D0D9D4 | hairlines |
| brand | #0B6B58 | viridian: buttons, links, focus |
| brand-hover | #085848 | button hover |
| highlight | #C4EEDF | chips, affiliate notes |
| selection | #9FE6CE | ::selection, the app tile's fill |
| night | #0E1B18 | start band, footer |
| night-raised | #172A25 | panels on night |
| on-night | #EFF2EF | text on night |
| on-night-muted | #A7B8B1 | secondary text on night |
| night-rule | #2A3D37 | hairlines and the unfilled track on night |
| brand-on-night | #5FD3B0 | mint: nodes, fill and links on night |

**Radii:** soft squares. `control` 10px, `chip` 8px, `panel` 14px, `image` 14px.

**Wordmark:** the Full G (ink ring, viridian fill) beside "GoFullCrypto" in Familjen Grotesk 700. No colour accent inside the name.

**Home, in order**

1. Hero: H1 "What would your life look like if you went all in on crypto?", the site description as the lede, the asset list, "See the stack" (to #stack) and "Where to start", and the hero Full G filling by quarters.
2. Your crypto life, by what you're doing (#areas): a two-by-two of surface cards (one column on mobile) for Buy and trade, Hold and secure, Use it, and Track and report. Each card's glyph is the Full G with its own quarter filled, and lists up to three guides.
3. The stack you'd use to go all in (#stack): Exchange, Hardware wallet, Tax. Only partners with an affiliate URL that serve the visitor's country appear.
4. Where to start (#start), on night: three numbered nodes on a fill track (open an account, secure a wallet, keep records for tax), each linking to a matching guide when one exists.
5. Choosing between services: comparison guides (hidden when empty).
6. Latest guides, the first one as a lead item.
7. Sister panel: "Bitcoin only? GoFullBitcoin."

**Navigation:** Start here (#start), Wallets, Comparisons, Stack, Glossary, Disclosures, "Bitcoin only? GoFullBitcoin" (from `xl`; below that it is in the footer), and a "See the stack" button.

**Post page:** same structure as Bitcoin with crypto tokens. The TOC is not numbered; its active item gets the highlight fill and the brand bar on the rail.

## Shared structure

- **Header:** solid paper, 64px, sticky, bottom rule, no blur, with the scroll progress line on its bottom edge and one action button. Below `lg` the links and the action fold into a native `<details>` menu.
- **Footer:** night ground. The mark and site name, one sentence, the risk line, a two-column link list (Guides, Glossary, Disclosures, RSS, llms.txt, plus the sister site on GoFullCrypto only), then the © line. GoFullBitcoin's footer has no sister-site link.
- **Lists:** guides appear as ruled rows on a heavy top rule (date column, title, excerpt, category chip), never as card grids. The whole row is the link. On the home page and the blog index, the first item can be a lead: a larger title with its cover, or the title across nine columns when there is no cover.
- **Partner cards:** logo, name, one line, where it's available ("Set up worldwide" or "Set up for {countries}"), and one `btn-sm` to `/go/{slug}` with `rel="sponsored"`.
- **Post page:**
  - Breadcrumb, category chip, H1, serif lede, "By {name}. Updated {date}. {n} min read.", cover, affiliate note, then TOC 15rem | body | rail 18rem from `xl`.
  - Between `lg` and `xl` the page is body and rail, and below `lg` a single column.
  - FAQ heading: "Questions people ask". After the article, "Keep reading" lists up to three posts from the same category.
- **Dates:** "12 March 2026" (en-CA month names, day first), always in a `<time dateTime>`.
- **Empty states:** "No guides here yet." in a dashed panel. The 404 says "That page doesn't exist." and links to the guides and home.

## Glossary

Both sites have a glossary of the words a newcomer meets, at `/glossary` (A to Z index) and `/glossary/[slug]` (one term).

- **Data.** Terms are typed code, not Sanity documents: `apps/<site>/src/lib/glossary.ts` (`GLOSSARY`). Each term has a slug, the term, a one-sentence `short` answer, `body` paragraphs, optional `matches` and optional `related` slugs. GoFullBitcoin's list is Bitcoin-only: no other coins or networks, and no "crypto".
- **Writing a term.** The short answer stands alone and fits a hover card. The body says what it means for the reader in plain words, with the risk where there is one. Same copy rules as the rest of the site. No numbers that can go stale.
- **Auto-linking.** `PostBody` runs `linkGlossaryInBody` (`packages/blog/src/lib/glossary.ts`) over every post body. It links the first mention of each term, at most 12 per post, case-insensitive and on whole words, longest phrase first. It skips headings and text that is already a link. The link (`GlossaryTermLink`) has a dotted brand underline and, on devices with hover, a card with the short answer. Editors never place these links by hand.
- **Matching.** A term matches its own name unless `matches` is set, which then replaces it. Set `matches` when the name is an everyday word ("Spread" matches "bid-ask spread", not "spread"), or to add plurals and short forms. Two terms may not claim one phrase.
- **Term page.** Breadcrumb, H1, the short answer as the lede, the body (itself auto-linked to other terms), related terms, up to six guides that mention the term, and previous / all / next.
- **Discovery.** Both pages are in the header nav, the footer, the sitemap and `llms.txt`, with `DefinedTermSet` and `DefinedTerm` JSON-LD and their own OG and Twitter cards.
- **Check.** `pnpm verify:seo` validates both lists (unique kebab-case slugs, a short answer and body, no shared phrases, related slugs that exist) and tests the linker.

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

**The Full G.** One mark for both sites, in two colourways. It is built on a 256 grid:

- an open ring (radius 104, stroke 30, opening of 38 degrees at the right);
- a solid disc (radius 54);
- a bar (28 tall) from the disc to the ring's outer edge.

At 40px and below, use the small cut (radius 108, stroke 37, disc 42, bar 36, opening 46 degrees), which keeps the opening and the bar visible at 16px. `GoFullGlyph` in `packages/blog/src/components/FullMark.tsx` switches cuts by size; `FullMarkHero` draws the animated hero version.

| | GoFullBitcoin | GoFullCrypto |
|---|---|---|
| Ring on light | ink #1C1814 | ink #0F1A17 |
| Fill | orange #F7931A | viridian #0B6B58 |
| App tile | ink tile, paper ring, orange fill | viridian tile, #F8FAF8 ring, #9FE6CE fill |
| On night | paper ring, orange fill | paper ring, mint #5FD3B0 fill |

GoFullBitcoin's mark is Bitcoin-only artwork: no altcoin marks appear on GoFullBitcoin.

**Files.** `scripts/brand/build_marks.py` generates every mark from that one geometry. Don't hand-edit its outputs; change the script and rerun it.

- `docs/brand/<bitcoin|crypto>/`: the logo kit. It holds the symbol, the reversed, mono-black and mono-white versions, the small cut, the app tile and three lockups (light, reversed, mono-black). Lockup names are outlined from the card fonts. On GoFullBitcoin the B is the Bitcoin sign, orange except in the mono-black lockup.
- `apps/<site>/public/brand/mark.svg` (app tile) and `apps/<site>/src/app/icon.svg` (small-cut tile).
- `scripts/brand/render.sh <path to render_png.py>` then renders these from the SVGs in `apps/<site>/.brand-build/` (git-ignored):
  - `src/app/icon.png` (512x512);
  - `src/app/apple-icon.png` (180x180, square corners);
  - `src/app/favicon.ico` (16, 32 and 48);
  - `public/brand/icon-192/512.png` and `public/icons/icon-192/512.png`;
  - `public/brand/logo.png` (1200x200 lockup, used by JSON-LD `Organization.logo`).
  `render_png.py` ships with the logo-design skill.

To rebuild: run `python3 scripts/brand/build_marks.py` (needs `fonttools`), then run `render.sh`.

The header lockup is `Wordmark.tsx` (mark plus name). The footer uses the night colourway through `BrandMark tone="dark"`.

**Social cards.** Every page gets `og:image` and `twitter:image` with `twitter:card = summary_large_image`.

- One renderer, `packages/blog/src/og/card.tsx`, draws a 1200x630 card on the site's night colour:
  - the mark and site name at the top;
  - an optional label chip in the brand colour;
  - the title and the excerpt;
  - a footer with the meta (category, author) on the left and the domain on the right;
  - the Full G drawn large in a quiet ring colour, cropped off the bottom right with its bar and opening in view.
  Sentence case, no gradients, no uppercase labels. Each app's `OG_THEME` and `HERO_MARK_SVG` live in `src/lib/brand.ts`.
- Each page segment has `opengraph-image.tsx` and `twitter-image.tsx`: the root (home and 404), `/blog`, `/disclosures`, `/blog/[slug]` (posts and category hubs), `/blog/authors/[slug]`, `/blog/tag/[slug]`, `/glossary` and `/glossary/[slug]`. A new page segment must add both files next to its `page.tsx`.
- Metadata comes from `packages/blog/src/lib/metadata.ts`: `buildRootMetadata` in `layout.tsx`, and `buildPageMetadata` / `buildPostMetadata` in pages. Pages leave `images` unset so Next.js attaches the segment's image files. A page that hand-rolls an `openGraph` object drops the image, so don't.
- `/og/default.png` is the stable default card URL used by the root metadata.
- Card fonts are static TTFs in `apps/<site>/src/og/fonts`, bundled through `outputFileTracingIncludes`.

**Sitemap and llms.txt.**

- `sitemap.ts` and `robots.txt` in both apps call `buildSitemapEntries` and `buildRobotsTxt` (`packages/blog/src/lib/sitemap.ts`). The sitemap lists `/`, `/blog`, `/disclosures`, `/glossary` and every term, every live post with its newest date, categories and authors with live posts, and the RSS feed. It never lists `/studio`, `/api` or `/go`. robots.txt disallows `/studio`, `/api/` and `/go/` and points at `/sitemap.xml`.
- `llms.txt` follows llmstxt.org: H1 site name, a blockquote summary, main pages, the site's pillars, every live guide from Sanity grouped by category, policies, and discovery links. Built by `buildLlmsTxt` (`packages/blog/src/lib/llms.ts`). GoFullBitcoin's file has no "crypto" and no GoFullCrypto link.

**Check.** `pnpm verify:seo` fails when a brand or icon file is missing or the wrong size, a page segment lacks its OG or Twitter image, a page hand-rolls `openGraph`, a route skips the shared builders, the builders misbehave, or GoFullBitcoin's chrome, cards or `llms.txt` mention "crypto" or GoFullCrypto.
