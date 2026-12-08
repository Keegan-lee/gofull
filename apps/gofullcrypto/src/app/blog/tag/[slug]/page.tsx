import type { Metadata } from 'next';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import { postsByTag } from '@gofull/blog/lib/queries';
import { SITE_NAME, SITE_URL, TAG_INDEX_THRESHOLD } from '@/lib/constants';
import type { IPost } from '@gofull/blog/types';

interface ITagPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ITagPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  const posts = await sanityFetch<IPost[]>(postsByTag, { tag }).catch(() => []);

  const noindex = posts.length < TAG_INDEX_THRESHOLD;

  return {
    title: `#${tag}`,
    description: `Articles tagged "${tag}" on ${SITE_NAME}.`,
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `#${tag} | ${SITE_NAME}`,
      description: `Articles tagged "${tag}".`,
      url: `${SITE_URL}/blog/tag/${slug}`,
    },
  };
}

export default async function TagPage({ params }: ITagPageProps) {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  const posts = await sanityFetch<IPost[]>(postsByTag, { tag }).catch(() => []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        #{tag}
      </h1>

      {posts.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post._id} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <h2 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 dark:text-gray-100">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">{post.excerpt}</p>
                <p className="mt-3 text-xs text-gray-500">{post.publishedAt}</p>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-10 text-gray-500">No articles with this tag yet.</p>
      )}
    </div>
  );
}
