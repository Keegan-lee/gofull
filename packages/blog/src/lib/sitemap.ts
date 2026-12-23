import type { MetadataRoute } from 'next';

export interface ISitemapPost {
  slug: string;
  publishedAt: string;
  lastReviewed?: string;
  _updatedAt?: string;
}

export interface ISitemapCategory {
  slug: string;
  postCount: number;
}

export interface ISitemapAuthor {
  slug: string;
  postCount: number;
}

export interface ISitemapInput {
  siteUrl: string;
  posts: ISitemapPost[];
  categories: ISitemapCategory[];
  authors: ISitemapAuthor[];
  /** Glossary term slugs. When present, /glossary and every /glossary/<slug> are listed. */
  glossary?: string[];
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

/**
 * Sitemap standard for both sites: home, guides index and disclosures, every
 * live post (lastModified from the newest of lastReviewed, _updatedAt and
 * publishedAt), every category and author with live posts, plus the RSS feed.
 * The glossary index and its terms are listed when the site has a glossary.
 * Never lists /studio, /api or /go.
 */
export function buildSitemapEntries({ siteUrl, posts, categories, authors, glossary = [] }: ISitemapInput): MetadataRoute.Sitemap {
  const newest = latest(posts.flatMap((p) => [p.lastReviewed, p._updatedAt, p.publishedAt]));
  const entries: MetadataRoute.Sitemap = [
    { url: join(siteUrl, '/'), ...(newest ? { lastModified: newest } : {}), changeFrequency: 'daily', priority: 1 },
    { url: join(siteUrl, '/blog'), ...(newest ? { lastModified: newest } : {}), changeFrequency: 'daily', priority: 0.8 },
    { url: join(siteUrl, '/disclosures'), changeFrequency: 'monthly', priority: 0.3 },
  ];

  for (const post of posts) {
    if (!post.slug) continue;
    const lastModified = latest([post.lastReviewed, post._updatedAt, post.publishedAt]);
    entries.push({
      url: join(siteUrl, '/blog/' + post.slug),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  for (const category of categories) {
    if (category.slug && category.postCount > 0) {
      entries.push({ url: join(siteUrl, '/blog/' + category.slug), changeFrequency: 'weekly', priority: 0.6 });
    }
  }

  for (const author of authors) {
    if (author.slug && author.postCount > 0) {
      entries.push({ url: join(siteUrl, '/blog/authors/' + author.slug), changeFrequency: 'weekly', priority: 0.4 });
    }
  }

  if (glossary.length > 0) {
    entries.push({ url: join(siteUrl, '/glossary'), changeFrequency: 'weekly', priority: 0.6 });
    for (const slug of glossary) {
      if (slug) entries.push({ url: join(siteUrl, '/glossary/' + slug), changeFrequency: 'monthly', priority: 0.5 });
    }
  }

  entries.push({ url: join(siteUrl, '/feed/blog'), changeFrequency: 'daily', priority: 0.3 });

  const seen = new Set<string>();
  return entries.filter((entry) => {
    const path = new URL(entry.url).pathname;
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
