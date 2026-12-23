import type { MetadataRoute } from 'next';
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, languageAlternates, localePath, type Locale } from './i18n';

export interface ISitemapPost {
  slug: string;
  publishedAt: string;
  lastReviewed?: string;
  _updatedAt?: string;
  /** Language of the post; missing means English. */
  language?: Locale | null;
  /** The same guide in other languages (sitemapPostsQuery projects these). */
  translations?: Array<{ language?: Locale | null; slug?: string | null }> | null;
}

/** Live post counts per language. */
export type LocaleCounts = Partial<Record<Locale, number>>;

export interface ISitemapCategory {
  slug: string;
  postCount: number;
  postCounts?: LocaleCounts | null;
}

export interface ISitemapAuthor {
  slug: string;
  postCount: number;
  postCounts?: LocaleCounts | null;
}

export interface ISitemapInput {
  siteUrl: string;
  posts: ISitemapPost[];
  categories: ISitemapCategory[];
  authors: ISitemapAuthor[];
  /** Glossary term slugs. When present, /glossary and every /glossary/<slug> are listed. */
  glossary?: string[];
  /** Languages the site's fixed pages and glossary are published in. Defaults to all. */
  locales?: readonly Locale[];
}

/** Paths that must never appear in a sitemap. */
export const SITEMAP_EXCLUDED_PREFIXES = ['/studio', '/api', '/go'];

function join(siteUrl: string, path: string) {
  return siteUrl.replace(/\/$/, '') + path;
}

function latest(dates: Array<string | undefined>): string | undefined {
  const valid = dates.filter((d): d is string => Boolean(d) && !Number.isNaN(Date.parse(d as string)));
  if (valid.length === 0) return undefined;
  return valid.reduce((a, b) => (Date.parse(a) >= Date.parse(b) ? a : b));
}

type SitemapEntry = MetadataRoute.Sitemap[number];

function countFor(item: { postCount: number; postCounts?: LocaleCounts | null }, locale: Locale): number {
  if (item.postCounts && typeof item.postCounts[locale] === 'number') return item.postCounts[locale] as number;
  return locale === DEFAULT_LOCALE ? item.postCount : 0;
}

/**
 * Sitemap standard for both sites: home, guides index and disclosures, every
 * live post (lastModified from the newest of lastReviewed, _updatedAt and
 * publishedAt), every category and author with live posts, plus the RSS feed.
 * The glossary index and its terms are listed when the site has a glossary.
 * Pages published in several languages get one entry per language, each with
 * hreflang alternates for the others. Never lists /studio, /api or /go.
 */
export function buildSitemapEntries({
  siteUrl,
  posts,
  categories,
  authors,
  glossary = [],
  locales = LOCALES,
}: ISitemapInput): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const everyLocale = (path: string, entry: Omit<SitemapEntry, 'url' | 'alternates'>) => {
    const languages = languageAlternates(siteUrl, path, locales);
    for (const locale of locales) {
      entries.push({ url: join(siteUrl, localePath(locale, path)), ...entry, alternates: { languages } });
    }
  };
  const inLocales = (path: string, active: Locale[], entry: Omit<SitemapEntry, 'url' | 'alternates'>) => {
    if (active.length === 0) return;
    const languages = languageAlternates(siteUrl, path, active);
    for (const locale of active) {
      entries.push({ url: join(siteUrl, localePath(locale, path)), ...entry, ...(active.length > 1 ? { alternates: { languages } } : {}) });
    }
  };

  const newestIn = (locale: Locale) =>
    latest(posts.filter((p) => (p.language ?? DEFAULT_LOCALE) === locale).flatMap((p) => [p.lastReviewed, p._updatedAt, p.publishedAt]));
  const newest = latest(posts.flatMap((p) => [p.lastReviewed, p._updatedAt, p.publishedAt]));
  for (const locale of locales) {
    const languages = languageAlternates(siteUrl, '/', locales);
    const home = locale === DEFAULT_LOCALE ? newest : newestIn(locale);
    entries.push({ url: join(siteUrl, localePath(locale, '/')), ...(home ? { lastModified: home } : {}), changeFrequency: 'daily', priority: 1, alternates: { languages } });
  }
  for (const locale of locales) {
    const languages = languageAlternates(siteUrl, '/blog', locales);
    const blog = locale === DEFAULT_LOCALE ? newest : newestIn(locale);
    entries.push({ url: join(siteUrl, localePath(locale, '/blog')), ...(blog ? { lastModified: blog } : {}), changeFrequency: 'daily', priority: 0.8, alternates: { languages } });
  }
  everyLocale('/disclosures', { changeFrequency: 'monthly', priority: 0.3 });

  for (const post of posts) {
    if (!post.slug) continue;
    const locale = post.language ?? DEFAULT_LOCALE;
    const lastModified = latest([post.lastReviewed, post._updatedAt, post.publishedAt]);
    const versions = new Map<Locale, string>([[locale, post.slug]]);
    for (const t of post.translations ?? []) {
      const l = t?.language ?? DEFAULT_LOCALE;
      if (t?.slug && (LOCALES as readonly string[]).includes(l) && !versions.has(l)) versions.set(l, t.slug);
    }
    const languages: Record<string, string> = {};
    for (const [l, slug] of versions) languages[LOCALE_INFO[l].hreflang] = join(siteUrl, localePath(l, '/blog/' + slug));
    if (versions.has(DEFAULT_LOCALE)) languages['x-default'] = join(siteUrl, '/blog/' + versions.get(DEFAULT_LOCALE));
    entries.push({
      url: join(siteUrl, localePath(locale, '/blog/' + post.slug)),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
      ...(versions.size > 1 ? { alternates: { languages } } : {}),
    });
  }

  for (const category of categories) {
    if (!category.slug) continue;
    inLocales('/blog/' + category.slug, locales.filter((l) => countFor(category, l) > 0), { changeFrequency: 'weekly', priority: 0.6 });
  }

  for (const author of authors) {
    if (!author.slug) continue;
    inLocales('/blog/authors/' + author.slug, locales.filter((l) => countFor(author, l) > 0), { changeFrequency: 'weekly', priority: 0.4 });
  }

  if (glossary.length > 0) {
    everyLocale('/glossary', { changeFrequency: 'weekly', priority: 0.6 });
    for (const slug of glossary) {
      if (slug) everyLocale('/glossary/' + slug, { changeFrequency: 'monthly', priority: 0.5 });
    }
  }

  for (const locale of locales) {
    entries.push({ url: join(siteUrl, localePath(locale, '/feed/blog')), changeFrequency: 'daily', priority: 0.3 });
  }

  const seen = new Set<string>();
  return entries.filter((entry) => {
    const path = new URL(entry.url).pathname.replace(/^\/(fr|es|hi)(?=\/|$)/, '') || '/';
    if (SITEMAP_EXCLUDED_PREFIXES.some((p) => path === p || path.startsWith(p + '/'))) return false;
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}

const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'cohere-ai',
  'YouBot',
  'Bytespider',
];

/** robots.txt standard: allow AI crawlers, block the studio, API and affiliate redirects, point at the sitemap. */
export function buildRobotsTxt(site: { name: string; url: string }): string {
  const siteUrl = site.url.replace(/\/$/, '');
  const disallow = ['Disallow: /studio', 'Disallow: /api/', 'Disallow: /go/'];
  const lines = [
    '# ' + site.name + ' robots.txt',
    '# AI index: ' + siteUrl + '/llms.txt',
    '# Sitemap: ' + siteUrl + '/sitemap.xml',
    '',
  ];
  for (const bot of AI_CRAWLERS) {
    lines.push('User-agent: ' + bot, 'Allow: /', ...disallow, '');
  }
  lines.push('User-agent: *', 'Allow: /', ...disallow, '', 'Sitemap: ' + siteUrl + '/sitemap.xml', '');
  return lines.join('\n');
}

export const TEXT_HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=86400',
};
