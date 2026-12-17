import type { IPostListItem } from '../components/PostList';
import type { ISanityImage } from '../types';
import { slugOf } from './slug';

/** Post shape from allLivePostsQuery and the other list queries. */
export interface IListPost {
  _id: string;
  title: string;
  slug: string | { current?: string | null };
  excerpt?: string | null;
  publishedAt?: string | null;
  cover?: (ISanityImage & { alt?: string }) | null;
  category?: { title?: string | null; slug?: string | { current?: string | null } | null } | null;
}

export type CoverResolver = (
  cover: ISanityImage & { alt?: string },
) => { src: string; alt: string; width: number; height: number } | null;

/** Maps a list-query post onto a PostList row. */
export function toPostListItem(post: IListPost, cover?: CoverResolver): IPostListItem {
  const categorySlug = slugOf(post.category?.slug);
  return {
    id: post._id,
    href: `/blog/${slugOf(post.slug)}`,
    title: post.title,
    excerpt: post.excerpt,
    date: post.publishedAt,
    categoryTitle: post.category?.title ?? null,
    categoryHref: categorySlug ? `/blog/${categorySlug}` : null,
    cover: post.cover?.asset && cover ? cover(post.cover) : null,
  };
}
