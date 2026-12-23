/**
 * Verifies the brand, social card, sitemap and llms.txt standards for both sites.
 * Run with: pnpm verify:seo
 *
 * Checks source files only (no network), so it runs in CI and before every PR.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { buildSitemapEntries, buildRobotsTxt } from '../packages/blog/src/lib/sitemap';
import { buildLlmsTxt, validateLlmsTxt } from '../packages/blog/src/lib/llms';
import { buildPageMetadata, buildPostMetadata, buildRootMetadata } from '../packages/blog/src/lib/metadata';
import {
  createGlossaryMatcher,
  createLinkState,
  linkGlossaryInBody,
  validateGlossary,
  validateGlossaryTranslation,
  type GlossaryTranslations,
  type IGlossaryTerm,
} from '../packages/blog/src/lib/glossary';
import { LOCALES, PREFIXED_LOCALES } from '../packages/blog/src/lib/i18n';
import { routeLocale } from '../packages/blog/src/lib/localeProxy';
import { GLOSSARY as BITCOIN_GLOSSARY } from '../apps/gofullbitcoin/src/lib/glossary';
import { GLOSSARY as CRYPTO_GLOSSARY } from '../apps/gofullcrypto/src/lib/glossary';
import { fr as bitcoinFr } from '../apps/gofullbitcoin/src/lib/glossary-i18n/fr';
import { es as bitcoinEs } from '../apps/gofullbitcoin/src/lib/glossary-i18n/es';
import { hi as bitcoinHi } from '../apps/gofullbitcoin/src/lib/glossary-i18n/hi';
import { fr as cryptoFr } from '../apps/gofullcrypto/src/lib/glossary-i18n/fr';
import { es as cryptoEs } from '../apps/gofullcrypto/src/lib/glossary-i18n/es';
import { hi as cryptoHi } from '../apps/gofullcrypto/src/lib/glossary-i18n/hi';

const root = resolve(__dirname, '..');
const failures: string[] = [];
const notes: string[] = [];

function check(condition: unknown, message: string) {
  if (!condition) failures.push(message);
}

const sites = [
  { app: 'gofullcrypto', name: 'GoFullCrypto', url: 'https://gofullcrypto.com', bitcoinOnly: false },
  { app: 'gofullbitcoin', name: 'GoFullBitcoin', url: 'https://gofullbitcoin.com', bitcoinOnly: true },
];

const IMAGE_EXT = ['tsx', 'ts', 'png', 'jpg', 'jpeg'];
function hasImageFile(dir: string, kind: 'opengraph-image' | 'twitter-image') {
  return IMAGE_EXT.some((ext) => existsSync(join(dir, kind + '.' + ext)));
}

function pageDirs(dir: string, out: string[] = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) pageDirs(full, out);
    else if (entry === 'page.tsx' || entry === 'page.ts') out.push(dir);
  }
  return out;
}

function pngSize(path: string): { width: number; height: number } | null {
  const buf = readFileSync(path);
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function icoSizes(path: string): number[] {
  const buf = readFileSync(path);
  const count = buf.readUInt16LE(4);
  return Array.from({ length: count }, (_, i) => buf.readUInt8(6 + 16 * i) || 256);
}

for (const site of sites) {
  const appDir = join(root, 'apps', site.app);
  // Every page lives under app/[locale] (English unprefixed via src/proxy.ts); icons, sitemap and robots stay at app/.
  const app = join(appDir, 'src', 'app');
  const src = join(app, '[locale]');
  const label = site.app + ': ';

  // 1. Brand, favicon and app icon files.
  const required: Array<[string, [number, number] | null]> = [
    ['src/app/icon.svg', null],
    ['src/app/icon.png', [512, 512]],
    ['src/app/apple-icon.png', [180, 180]],
    ['src/app/favicon.ico', null],
    ['src/app/manifest.ts', null],
    ['public/brand/mark.svg', null],
    ['public/brand/logo.png', null],
    ['public/brand/icon-192.png', [192, 192]],
    ['public/brand/icon-512.png', [512, 512]],
    ['public/icons/icon-192.png', [192, 192]],
    ['public/icons/icon-512.png', [512, 512]],
    ['src/components/Shell/BrandMark.tsx', null],
  ];
  for (const [file, size] of required) {
    const path = join(appDir, file);
    check(existsSync(path), label + 'missing ' + file);
    if (size && existsSync(path)) {
      const actual = pngSize(path);
      check(actual && actual.width === size[0] && actual.height === size[1], label + file + ' must be ' + size.join('x'));
    }
  }
  if (existsSync(join(app, 'favicon.ico'))) {
    const sizes = icoSizes(join(app, 'favicon.ico'));
    check(sizes.includes(16) && sizes.includes(32), label + 'favicon.ico must contain 16x16 and 32x32');
  }
  const mark = existsSync(join(appDir, 'src/components/Shell/BrandMark.tsx'))
    ? readFileSync(join(appDir, 'src/components/Shell/BrandMark.tsx'), 'utf8')
    : '';
  const wordmark = readFileSync(join(appDir, 'src/components/Shell/Wordmark.tsx'), 'utf8');
  check(wordmark.includes('BrandMark'), label + 'Wordmark must render BrandMark');
  check(mark.length > 0, label + 'BrandMark missing');

  // 2. Social card coverage: every page segment ships its own OG and Twitter image.
  check(hasImageFile(src, 'opengraph-image'), label + 'root opengraph-image missing');
  check(hasImageFile(src, 'twitter-image'), label + 'root twitter-image missing');
  check(existsSync(join(app, 'og', 'default.png', 'route.tsx')), label + 'missing /og/default.png route');
  for (const dir of pageDirs(src)) {
    const route = '/' + relative(src, dir);
    // The catch-all only renders not-found.
    if (route.startsWith('/[...rest]')) continue;
    check(hasImageFile(dir, 'opengraph-image'), label + route + ' has no opengraph-image file');
    check(hasImageFile(dir, 'twitter-image'), label + route + ' has no twitter-image file');
  }

  // Pages must not set openGraph/twitter images by hand in a way that drops the card,
  // and must not hand-roll openGraph objects outside the shared builders.
  for (const dir of pageDirs(src)) {
    const route = '/' + relative(src, dir);
    const page = readFileSync(join(dir, 'page.tsx'), 'utf8');
    if (/openGraph:\s*{/.test(page)) {
      failures.push(label + route + ' hand-rolls openGraph; use buildPageMetadata/buildPostMetadata or omit metadata');
    }
  }

  const layout = readFileSync(join(src, 'layout.tsx'), 'utf8');
  check(layout.includes('buildRootMetadata'), label + '[locale]/layout.tsx must use buildRootMetadata');
  check(layout.includes('LOCALE_INFO[locale].htmlLang'), label + '[locale]/layout.tsx must set <html lang> per language');
  check(!existsSync(join(app, 'layout.tsx')), label + 'app/layout.tsx must not exist: the root layout is app/[locale]/layout.tsx');
  check(existsSync(join(app, 'studio', 'layout.tsx')), label + 'studio needs its own root layout');
  const proxy = existsSync(join(appDir, 'src', 'proxy.ts')) ? readFileSync(join(appDir, 'src', 'proxy.ts'), 'utf8') : '';
  check(proxy.includes('routeLocale'), label + 'src/proxy.ts must route languages with routeLocale');

  // 3. Sitemap, robots and llms.txt routes use the shared builders.
  check(readFileSync(join(app, 'sitemap.ts'), 'utf8').includes('buildSitemapEntries'), label + 'sitemap.ts must use buildSitemapEntries');
  check(readFileSync(join(app, 'robots.txt', 'route.ts'), 'utf8').includes('buildRobotsTxt'), label + 'robots route must use buildRobotsTxt');
  const llmsRoute = readFileSync(join(src, 'llms.txt', 'route.ts'), 'utf8');
  check(llmsRoute.includes('buildLlmsTxt'), label + 'llms.txt route must use buildLlmsTxt');

  // Glossary: index and term routes, listed in the sitemap and llms.txt, linked from post bodies.
  check(existsSync(join(src, 'glossary', 'page.tsx')), label + 'missing /glossary page');
  check(existsSync(join(src, 'glossary', '[slug]', 'page.tsx')), label + 'missing /glossary/[slug] page');
  check(readFileSync(join(app, 'sitemap.ts'), 'utf8').includes('glossary:'), label + 'sitemap.ts must pass the glossary');
  check(llmsRoute.includes('glossaryFor'), label + 'llms.txt must list the glossary in its language');
  const postBody = readFileSync(join(appDir, 'src/components/Blog/PostBody.tsx'), 'utf8');
  check(postBody.includes('linkGlossaryInBody'), label + 'PostBody must link glossary terms');

  // 4. Bitcoin-only purity for GoFullBitcoin chrome, metadata, social cards and llms.txt.
  if (site.bitcoinOnly) {
    const files = [
      'src/app/[locale]/llms.txt/route.ts',
      'src/app/[locale]/layout.tsx',
      'src/app/[locale]/page.tsx',
      'src/app/[locale]/disclosures/page.tsx',
      'src/app/robots.txt/route.ts',
      'src/app/manifest.ts',
      'src/content/types.ts',
      ...LOCALES.map((l) => 'src/content/' + l + '.ts'),
      ...PREFIXED_LOCALES.map((l) => 'src/lib/glossary-i18n/' + l + '.ts'),
      'src/components/Shell/SiteHeader.tsx',
      'src/components/Shell/SiteFooter.tsx',
      'src/lib/brand.ts',
      'src/og/default-card.tsx',
      'src/og/guides-card.tsx',
      'src/og/disclosures-card.tsx',
      'src/og/blog-card.tsx',
      'src/og/glossary-card.tsx',
      'src/lib/glossary.ts',
      'src/components/Shell/Wordmark.tsx',
      'src/components/Shell/BrandMark.tsx',
      'public/brand/mark.svg',
      'src/app/icon.svg',
    ];
    for (const file of files) {
      const path = join(appDir, file);
      if (!existsSync(path)) continue;
      const text = readFileSync(path, 'utf8');
      check(!/gofullcrypto/i.test(text), label + file + ' references GoFullCrypto');
      // Latin-script "crypto" plus the Hindi spelling (क्रिप्टो).
      check(!/crypto|क्रिप्टो/i.test(text.replace(/GoFullBitcoin/g, '')), label + file + ' mentions "crypto"');
    }
  }
  for (const file of ['public/brand/mark.svg', 'src/app/icon.svg']) {
    check(!/coinkite|coldcard/i.test(readFileSync(join(appDir, file), 'utf8')), label + file + ' mentions CoinKite');
  }
}

// 5. Glossaries are valid: unique kebab-case slugs, no missing related terms, no phrase claimed twice.
for (const [name, terms] of [
  ['gofullbitcoin', BITCOIN_GLOSSARY],
  ['gofullcrypto', CRYPTO_GLOSSARY],
] as const) {
  for (const problem of validateGlossary(terms)) failures.push(name + ' glossary: ' + problem);
}

// Every glossary term is translated into every language, and translated phrases are unique within a language.
for (const [name, terms, translations] of [
  ['gofullbitcoin', BITCOIN_GLOSSARY, { fr: bitcoinFr, es: bitcoinEs, hi: bitcoinHi }],
  ['gofullcrypto', CRYPTO_GLOSSARY, { fr: cryptoFr, es: cryptoEs, hi: cryptoHi }],
] as Array<[string, IGlossaryTerm[], Record<string, GlossaryTranslations>]>) {
  for (const [locale, t] of Object.entries(translations)) {
    for (const problem of validateGlossaryTranslation(terms, t)) failures.push(name + ' glossary (' + locale + '): ' + problem);
  }
}

// Language routing: English unprefixed, /en/ redirected, other languages kept, static files untouched.
for (const [path, expected] of [
  ['/', 'rewrite:/en'],
  ['/glossary/sats', 'rewrite:/en/glossary/sats'],
  ['/llms.txt', 'rewrite:/en/llms.txt'],
  ['/fr', 'next'],
  ['/hi/blog/x', 'next'],
  ['/en/glossary', 'redirect:/glossary'],
  ['/en', 'redirect:/'],
  ['/en/blog/x/opengraph-image', 'next'],
  ['/brand/logo.png', 'next'],
] as const) {
  const route = routeLocale(path);
  const got = route.action === 'next' ? 'next' : route.action + ':' + route.pathname;
  check(got === expected, 'routeLocale(' + path + ') should be ' + expected + ', got ' + got);
}

// The linker: first mention only, never inside headings or existing links, whole words only.
{
  const matcher = createGlossaryMatcher(BITCOIN_GLOSSARY);
  const body = [
    { _type: 'block', _key: 'h', style: 'h2', markDefs: [], children: [{ _type: 'span', _key: 'h1', text: 'Your hardware wallet', marks: [] }] },
    {
      _type: 'block',
      _key: 'p',
      style: 'normal',
      markDefs: [{ _key: 'l', _type: 'link', href: 'https://example.com' }],
      children: [
        { _type: 'span', _key: 'a', text: 'Buy sats, then use a hardware wallet. ', marks: [] },
        { _type: 'span', _key: 'b', text: 'A self-custody link', marks: ['l'] },
        { _type: 'span', _key: 'c', text: ' Another hardware wallet, and satsback.', marks: [] },
      ],
    },
  ];
  const linked = linkGlossaryInBody(body as never, matcher, createLinkState()) as unknown as Array<{
    children: Array<{ text: string; marks?: string[] }>;
    markDefs?: Array<{ _type: string; slug?: string }>;
  }>;
  const glossaryMarks = linked[1].markDefs?.filter((d) => d._type === 'glossaryTerm').map((d) => d.slug) ?? [];
  check(linked[0].children.length === 1, 'glossary linker must leave headings alone');
  check(glossaryMarks.join(',') === 'sats,hardware-wallet', 'glossary linker should link sats and hardware-wallet once each, got ' + glossaryMarks.join(','));
  check(!linked[1].children.some((c) => c.marks?.includes('l') && c.marks.some((m) => m.startsWith('glossary-'))), 'glossary linker must skip text inside links');
}

const withGlossary = buildSitemapEntries({ siteUrl: 'https://gofullbitcoin.com', posts: [], categories: [], authors: [], glossary: ['sats'] }).map((e) => e.url);
check(withGlossary.includes('https://gofullbitcoin.com/glossary') && withGlossary.includes('https://gofullbitcoin.com/glossary/sats'), 'sitemap builder must list the glossary');
for (const l of PREFIXED_LOCALES) {
  check(withGlossary.includes('https://gofullbitcoin.com/' + l + '/glossary/sats'), 'sitemap builder must list the glossary in ' + l);
}

// 6. Builder behaviour.
const brand = { name: 'GoFullCrypto', url: 'https://gofullcrypto.com', description: 'Desc', publisher: 'Pub' };
const sitemap = buildSitemapEntries({
  siteUrl: brand.url,
  posts: [{ slug: 'a-guide', publishedAt: '2026-01-01', _updatedAt: '2026-02-01T00:00:00Z' }],
  categories: [
    { slug: 'wallets', postCount: 2 },
    { slug: 'empty', postCount: 0 },
  ],
  authors: [{ slug: 'keegan-francis', postCount: 1 }],
});
const urls = sitemap.map((e) => e.url);
for (const expected of ['/', '/blog', '/disclosures', '/blog/a-guide', '/blog/wallets', '/blog/authors/keegan-francis', '/feed/blog']) {
  check(urls.includes(brand.url + expected), 'sitemap builder missing ' + expected);
}
check(!urls.includes(brand.url + '/blog/empty'), 'sitemap builder includes an empty category');
check(!urls.some((u) => /\/(go|studio|api)(\/|$)/.test(new URL(u).pathname)), 'sitemap builder includes /go, /studio or /api');
check(sitemap.find((e) => e.url === brand.url + '/blog/a-guide')?.lastModified === '2026-02-01T00:00:00Z', 'sitemap lastModified should use the newest date');

const robots = buildRobotsTxt(brand);
check(robots.includes('Sitemap: https://gofullcrypto.com/sitemap.xml'), 'robots.txt must point at the sitemap');
check(robots.includes('Disallow: /studio') && robots.includes('Disallow: /go/'), 'robots.txt must disallow /studio and /go/');

const llms = buildLlmsTxt({
  siteName: 'GoFullBitcoin',
  siteUrl: 'https://gofullbitcoin.com',
  summary: 'Summary.',
  posts: [{ slug: 'how-to-buy-bitcoins-in-canada', title: 'How to buy bitcoin in Canada', excerpt: 'Guide.', categoryTitle: 'Start' }],
  policies: [{ title: 'Disclosures', path: '/disclosures' }],
});
for (const problem of validateLlmsTxt(llms)) failures.push('llms builder: ' + problem);
check(llms.includes('https://gofullbitcoin.com/blog/how-to-buy-bitcoins-in-canada'), 'llms builder missing posts');
check(!/crypto/i.test(llms), 'llms builder output mentions crypto');

const rootMeta = buildRootMetadata(brand);
check(Boolean(rootMeta.metadataBase), 'root metadata must set metadataBase');
const page = buildPageMetadata(brand, { title: 'Blog', description: 'D', path: '/blog' });
check(page.alternates?.canonical === 'https://gofullcrypto.com/blog', 'page metadata canonical');
check(page.openGraph !== null && typeof page.openGraph === 'object' && !('images' in page.openGraph), 'page metadata must leave images to the route image files');
check(typeof page.twitter === 'object' && page.twitter !== null && (page.twitter as { card?: string }).card === 'summary_large_image', 'twitter card must be summary_large_image');
const withImage = buildPageMetadata(brand, { title: 'X', path: '/x', image: { url: '/og/default.png', alt: 'X' } });
const img = (withImage.openGraph as { images?: Array<{ width?: number; height?: number }> }).images?.[0];
check(img?.width === 1200 && img?.height === 630, 'explicit social images must be 1200x630');
const post = buildPostMetadata(brand, { slug: 'p', title: 'P', publishedAt: '2026-01-01' });
check((post.openGraph as { type?: string }).type === 'article', 'post metadata must be og:type article');

if (failures.length > 0) {
  console.error('Standards check failed:');
  for (const f of failures) console.error('  - ' + f);
  process.exit(1);
}
for (const n of notes) console.log(n);
console.log('Standards check passed: brand icons, OG/Twitter image coverage, sitemap, robots.txt, llms.txt and glossary.');
