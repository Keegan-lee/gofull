import type { Metadata } from 'next';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery, allCategoriesQuery } from '@gofull/blog/lib/queries';
import { PostList } from '@gofull/blog/components';
import { slugOf } from '@gofull/blog/lib/slug';
import { toPostListItem, type IListPost } from '@gofull/blog/lib/postList';
import { imageFor } from '@/lib/sanity/image';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import type { ICategory } from '@gofull/blog/types';

const DESCRIPTION = `Bitcoin guides from ${SITE_NAME}: buying and stacking, self-custody and wallets, getting paid and spending, and tax records in Canada.`;

export const metadata: Metadata = {
  title: 'Blog',
  description: DESCRIPTION,
  openGraph: {
    title: `Blog | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/blog`,
  },
  twitter: {
    title: `Blog | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
};

export default async function BlogIndexPage() {
  const [posts, categories] = await Promise.all([
    sanityFetch<IListPost[]>(allLivePostsQuery).catch(() => []),
    sanityFetch<ICategory[]>(allCategoriesQuery).catch(() => []),
  ]);

  const visibleCategories = categories.filter((c) => !c.railHidden);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-5xl font-extrabold leading-tight text-ink">Guides</h1>

      {visibleCategories.length > 0 && (
        <nav className="mt-6" aria-label="Categories">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-ui text-[15px]">
            {visibleCategories.map((cat) => (
              <li key={cat._id}>
                <Link href={`/blog/${slugOf(cat.slug)}`} className="link text-link">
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
