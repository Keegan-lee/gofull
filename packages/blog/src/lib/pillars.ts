import { slugOf } from './slug';
import { DEFAULT_LOCALE, localePath, type Locale } from './i18n';

/** The category fields the pillar helpers need (allCategoriesQuery returns more). */
export interface IPillarCategory {
  _id: string;
  title: string;
  slug: string | { current?: string | null };
}

/** A post as returned by the list queries (slugs are projected to strings). */
export interface IPillarPost {
  _id: string;
  category?: { slug?: string | { current?: string | null } | null } | null;
}

/** Categories that exist in Sanity and match one of the given slugs, in slug order. */
export function categoriesFor<C extends IPillarCategory>(categories: C[], slugs: readonly string[]): C[] {
  return slugs
    .map((slug) => categories.find((c) => slugOf(c.slug) === slug))
    .filter((c): c is C => Boolean(c));
}

/**
 * Live posts whose category matches one of the slugs, only when that category
 * exists. Posts arrive newest first from the queries, so order is kept.
 */
export function postsFor<P extends IPillarPost>(
  posts: P[],
  categories: IPillarCategory[],
  slugs: readonly string[],
  limit?: number,
): P[] {
  const matched = new Set(categoriesFor(categories, slugs).map((c) => slugOf(c.slug)));
  if (matched.size === 0) return [];
  const result = posts.filter((p) => matched.has(slugOf(p.category?.slug)));
  return limit === undefined ? result : result.slice(0, limit);
}

/** Link to the first existing category among the slugs, otherwise to /blog. */
export function categoryHref(categories: IPillarCategory[], slugs: readonly string[], locale: Locale = DEFAULT_LOCALE): string {
  const [first] = categoriesFor(categories, slugs);
  return localePath(locale, first ? `/blog/${slugOf(first.slug)}` : '/blog');
}
