import type { IPostListItem } from '../components/PostList';
import type { ISanityImage } from '../types';
import { slugOf } from './slug';
import { DEFAULT_LOCALE, localePath, type Locale } from './i18n';

/** Post shape from allLivePostsQuery and the other list queries. */
export interface IListPost {
  _id: string;
  title: string;
  slug: string | { current?: string | null };
  excerpt?: string | null;
  publishedAt?: string | null;
  cover?: (ISanityImage & { alt?: string }) | null;
  category?: { title?: string | null; slug?: string | { current?: string | null } | null } | null;
  /** Language of the post; missing means English. */
  language?: string | null;
}

export type CoverResolver = (
  cover: ISanityImage & { alt?: string },
) => { src: string; alt: string; width: number; height: number } | null;

/**
 * Maps a list-query post onto a PostList row. Links use the post's own
 * language, so an English guide listed on a French page links to its English URL.
 */
export function toPostListItem(post: IListPost, cover?: CoverResolver, locale?: Locale): IPostListItem {
  const categorySlug = slugOf(post.category?.slug);
  const postLocale = (post.language as Locale | null | undefined) ?? locale ?? DEFAULT_LOCALE;
  return {
    id: post._id,
    href: localePath(postLocale, `/blog/${slugOf(post.slug)}`),
    title: post.title,
    excerpt: post.excerpt,
    date: post.publishedAt,
    categoryTitle: post.category?.title ?? null,
    categoryHref: categorySlug ? localePath(postLocale, `/blog/${categorySlug}`) : null,
    cover: post.cover?.asset && cover ? cover(post.cover) : null,
    language: postLocale,
  };
}
