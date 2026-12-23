import type { MetadataRoute } from 'next';
import { sanityFetch } from '@/lib/sanity/client';
import { sitemapPostsQuery, sitemapCategoriesQuery, sitemapAuthorsQuery } from '@gofull/blog/lib/queries';
import {
  buildSitemapEntries,
  type ISitemapPost,
  type ISitemapCategory,
  type ISitemapAuthor,
} from '@gofull/blog/lib/sitemap';
import { SITE_URL } from '@/lib/constants';
import { GLOSSARY } from '@/lib/glossary';

export const revalidate = 3600;

/** Sitemap standard: see packages/blog/src/lib/sitemap.ts. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories, authors] = await Promise.all([
    sanityFetch<ISitemapPost[]>(sitemapPostsQuery).catch(() => []),
    sanityFetch<ISitemapCategory[]>(sitemapCategoriesQuery).catch(() => []),
    sanityFetch<ISitemapAuthor[]>(sitemapAuthorsQuery).catch(() => []),
  ]);

  return buildSitemapEntries({ siteUrl: SITE_URL, posts, categories, authors, glossary: GLOSSARY.map((t) => t.slug) });
}
