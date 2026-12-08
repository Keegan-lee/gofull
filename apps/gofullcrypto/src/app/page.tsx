import type { Metadata } from 'next';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery, siteSettingsQuery } from '@gofull/blog/lib/queries';
import { JsonLdScript } from '@gofull/blog/components';
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from '@gofull/blog/lib/jsonLd';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL, PUBLISHER, SISTER_SITE } from '@/lib/constants';
import type { IPost, ISiteSettings } from '@gofull/blog/types';

export const metadata: Metadata = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default async function HomePage() {
  const [posts, settings] = await Promise.all([
    sanityFetch<IPost[]>(allLivePostsQuery).catch(() => []),
    sanityFetch<ISiteSettings | null>(siteSettingsQuery).catch(() => null),
  ]);

  const siteSettings: ISiteSettings = settings ?? {
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteName: SITE_NAME,
    siteUrl: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: PUBLISHER,
    sameAs: [SISTER_SITE.url],
    relatedLink: [SISTER_SITE.url],
  };

  const recentPosts = posts.slice(0, 6);

  return (
    <>
      <JsonLdScript data={buildOrganizationJsonLd(siteSettings)} />
      <JsonLdScript data={buildWebSiteJsonLd(siteSettings)} />

      <section className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 py-24 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Go Full Crypto
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">
            {SITE_DESCRIPTION}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/blog"
              className="inline-flex h-12 items-center rounded-lg bg-white px-8 text-sm font-bold text-emerald-900 transition-colors hover:bg-emerald-50"
            >
              Read the Blog
            </Link>
            <a
              href={SISTER_SITE.url}
              className="inline-flex h-12 items-center rounded-lg border-2 border-white/40 px-8 text-sm font-bold text-white transition-colors hover:bg-white/10"
              rel="noopener"
            >
              Visit {SISTER_SITE.name}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Latest Articles
        </h2>
        {recentPosts.length > 0 ? (
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <article key={post._id} className="group">
                <Link href={`/blog/${post.slug}`} className="block">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 dark:text-gray-100">
                    {post.title}
                  </h3>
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
          <p className="mt-8 text-gray-500">
            No articles yet. Add posts in{' '}
            <Link href="/studio" className="text-emerald-600 hover:underline">the studio</Link> to get started.
          </p>
        )}
      </section>
    </>
  );
}
