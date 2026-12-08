import type { Metadata } from 'next';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery, allCategoriesQuery } from '@gofull/blog/lib/queries';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import type { IPost, ICategory } from '@gofull/blog/types';

export const metadata: Metadata = {
  title: 'Blog',
  description: `Crypto guides, news, and reviews from ${SITE_NAME}.`,
  openGraph: {
    title: `Blog | ${SITE_NAME}`,
    description: `Crypto guides, news, and reviews from ${SITE_NAME}.`,
    url: `${SITE_URL}/blog`,
  },
  twitter: {
    title: `Blog | ${SITE_NAME}`,
    description: `Crypto guides, news, and reviews from ${SITE_NAME}.`,
  },
};

export default async function BlogIndexPage() {
  const [posts, categories] = await Promise.all([
    sanityFetch<IPost[]>(allLivePostsQuery).catch(() => []),
    sanityFetch<ICategory[]>(allCategoriesQuery).catch(() => []),
  ]);

  const visibleCategories = categories.filter((c) => !c.railHidden);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        Blog
      </h1>

      {visibleCategories.length > 0 && (
        <nav className="mt-6 flex flex-wrap gap-2" aria-label="Categories">
          {visibleCategories.map((cat) => (
            <Link
              key={cat._id}
              href={`/blog/${cat.slug.current}`}
              className="rounded-full border border-gray-200 px-4 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-gray-700 dark:text-gray-300"
            >
              {cat.title}
            </Link>
          ))}
        </nav>
      )}

      {posts.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post._id} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <h2 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 dark:text-gray-100">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                  {post.excerpt}
                </p>
                <p className="mt-3 text-xs text-gray-500">
                  {post.publishedAt} · {post.category?.title}
                </p>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-10 text-gray-500">
          No articles published yet.
        </p>
      )}
    </div>
  );
}
