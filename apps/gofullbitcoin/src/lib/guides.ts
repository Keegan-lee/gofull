import { DEFAULT_LOCALE, type Locale } from '@gofull/blog/lib/i18n';
import { localeParams } from '@gofull/blog/lib/queries';
import type { IListPost } from '@gofull/blog/lib/postList';
import { sanityFetch } from '@/lib/sanity/client';

/**
 * Guides from a list query in the page's language. While a language has no
 * guides for the list yet, it shows the English ones (each marked "in
 * English"), so no page is empty. `fallback` says which happened.
 */
export async function guidesIn(
  query: string,
  locale: Locale,
  params: Record<string, unknown> = {},
): Promise<{ posts: IListPost[]; fallback: boolean }> {
  const posts = await sanityFetch<IListPost[]>(query, localeParams(locale, params)).catch(() => []);
  if (posts.length > 0 || locale === DEFAULT_LOCALE) return { posts, fallback: false };
  const english = await sanityFetch<IListPost[]>(query, localeParams(DEFAULT_LOCALE, params)).catch(() => []);
  return { posts: english, fallback: english.length > 0 };
}
