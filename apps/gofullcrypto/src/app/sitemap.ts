import type { MetadataRoute } from 'next';
import { sanityFetch } from '@/lib/sanity/client';
import { sitemapPostsQuery, sitemapCategoriesQuery, sitemapAuthorsQuery } from '@gofull/blog/lib/queries';
import { SITE_URL, TAG_INDEX_THRESHOLD } from '@/lib/constants';

interface ISitemapPost {
  slug: string;
  publishedAt: string;
  lastReviewed?: string;
  _updatedAt?: string;
  categorySlug?: string;
}

interface ISitemapCategory {
  slug: string;
  description?: string;
  postCount: number;
}

interface ISitemapAuthor {
  slug: string;
  postCount: number;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories, authors] = await Promise.all([
    sanityFetch<ISitemapPost[]>(sitemapPostsQuery).catch(() => []),
    sanityFetch<ISitemapCategory[]>(sitemapCategoriesQuery).catch(() => []),
    sanityFetch<ISitemapAuthor[]>(sitemapAuthorsQuery).catch(() => []),
  ]);

  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/blog`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE_URL}/llms.txt`, changeFrequency: 'weekly', priority: 0.3 },
  ];

  for (const post of posts) {
    entries.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.lastReviewed || post._updatedAt || post.publishedAt,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  for (const cat of categories) {
    if (cat.description && cat.postCount > 0) {
      entries.push({
        url: `${SITE_URL}/blog/${cat.slug}`,
        changeFrequency: 'weekly',
        priority: 0.6,
      });
    }
  }

  for (const author of authors) {
    if (author.postCount > 0) {
      entries.push({
        url: `${SITE_URL}/blog/authors/${author.slug}`,
        changeFrequency: 'weekly',
        priority: 0.4,
      });
    }
  }

  // Tag pages only if above threshold
  const tagCounts: Record<string, number> = {};
  for (const post of posts) {
    // We'd need tags — for now we include the basic structure
  }

  entries.push({ url: `${SITE_URL}/feed/blog`, changeFrequency: 'daily', priority: 0.3 });

  return entries;
}
