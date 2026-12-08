import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import { authorBySlugQuery, postsByAuthor, siteSettingsQuery } from '@gofull/blog/lib/queries';
import { buildAuthorJsonLd } from '@gofull/blog/lib/jsonLd';
import { JsonLdScript } from '@gofull/blog/components';
import { SITE_NAME, SITE_URL, PUBLISHER } from '@/lib/constants';
import type { IAuthor, IPost, ISiteSettings } from '@gofull/blog/types';

interface IAuthorPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IAuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await sanityFetch<IAuthor | null>(authorBySlugQuery, { slug });
  if (!author) return { title: 'Not Found' };

  return {
    title: author.name,
    description: author.bio || `Articles by ${author.name}`,
    openGraph: {
      title: `${author.name} | ${SITE_NAME}`,
      description: author.bio || `Articles by ${author.name}`,
    },
  };
}

export default async function AuthorPage({ params }: IAuthorPageProps) {
  const { slug } = await params;
  const [author, posts, settings] = await Promise.all([
    sanityFetch<IAuthor | null>(authorBySlugQuery, { slug }),
    sanityFetch<IPost[]>(postsByAuthor, { author: slug }).catch(() => []),
    sanityFetch<ISiteSettings | null>(siteSettingsQuery).catch(() => null),
  ]);

  if (!author) notFound();

  const siteSettings: ISiteSettings = settings ?? {
    _id: 'siteSettings', _type: 'siteSettings', siteName: SITE_NAME, siteUrl: SITE_URL, publisher: PUBLISHER,
  };

  return (
    <>
      <JsonLdScript data={buildAuthorJsonLd(author, siteSettings)} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
          {author.name}
        </h1>
        {author.role && <p className="mt-1 text-sm text-emerald-600">{author.role}</p>}
        {author.bio && <p className="mt-3 max-w-2xl text-gray-600 dark:text-gray-400">{author.bio}</p>}

        <h2 className="mt-10 text-xl font-bold text-gray-900 dark:text-gray-100">Articles</h2>
        {posts.length > 0 ? (
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post._id} className="group">
                <Link href={`/blog/${post.slug}`} className="block">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 dark:text-gray-100">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">{post.excerpt}</p>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-gray-500">No articles yet.</p>
        )}
      </div>
    </>
  );
}
