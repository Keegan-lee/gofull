import type { Metadata } from 'next';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery, allCategoriesQuery } from '@gofull/blog/lib/queries';
import { PostList } from '@gofull/blog/components';
import { slugOf } from '@gofull/blog/lib/slug';
import { toPostListItem, type IListPost } from '@gofull/blog/lib/postList';
import { imageFor } from '@/lib/sanity/image';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { BRAND } from '@/lib/brand';
import { SITE_NAME } from '@/lib/constants';
import type { ICategory } from '@gofull/blog/types';

const DESCRIPTION = `Bitcoin guides from ${SITE_NAME}: buying and stacking, self-custody and wallets, getting paid and spending, and tax records in Canada.`;

export const metadata: Metadata = buildPageMetadata(BRAND, {
  title: 'Blog',
  description: DESCRIPTION,
  path: '/blog',
});

export default async function BlogIndexPage() {
  const [posts, categories] = await Promise.all([
    sanityFetch<IListPost[]>(allLivePostsQuery).catch(() => []),
    sanityFetch<ICategory[]>(allCategoriesQuery).catch(() => []),
  ]);

  const visibleCategories = categories.filter((c) => !c.railHidden);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">Guides</h1>

      {visibleCategories.length > 0 && (
        <nav className="mt-8" aria-label="Categories">
          <ul className="flex flex-wrap gap-2">
            {visibleCategories.map((cat) => (
              <li key={cat._id}>
                <Link href={`/blog/${slugOf(cat.slug)}`} className="chip hover:bg-brand hover:text-on-brand">
                  {cat.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <PostList
        className="mt-12"
        items={posts.map((post) => toPostListItem(post, (c) => imageFor(c, 1200)))}
        lead
      />
    </div>
  );
}
