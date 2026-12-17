import type { Metadata } from 'next';
import { sanityFetch } from '@/lib/sanity/client';
import { postsByTag } from '@gofull/blog/lib/queries';
import { PostList } from '@gofull/blog/components';
import { toPostListItem, type IListPost } from '@gofull/blog/lib/postList';
import { SITE_NAME, SITE_URL, TAG_INDEX_THRESHOLD } from '@/lib/constants';

interface ITagPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ITagPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  const posts = await sanityFetch<IListPost[]>(postsByTag, { tag }).catch(() => []);
  const noindex = posts.length < TAG_INDEX_THRESHOLD;

  return {
    title: `#${tag}`,
    description: `Guides tagged "${tag}" on ${SITE_NAME}.`,
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `#${tag} | ${SITE_NAME}`,
      description: `Guides tagged "${tag}".`,
      url: `${SITE_URL}/blog/tag/${slug}`,
    },
  };
}

export default async function TagPage({ params }: ITagPageProps) {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  const posts = await sanityFetch<IListPost[]>(postsByTag, { tag }).catch(() => []);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-5xl font-extrabold leading-tight text-ink">
        Guides tagged &ldquo;{tag}&rdquo;
      </h1>
      <PostList className="mt-12" items={posts.map((post) => toPostListItem(post))} />
    </div>
  );
}
