import type { Metadata } from 'next';
import { sanityFetch } from '@/lib/sanity/client';
import { postsByTag } from '@gofull/blog/lib/queries';
import { PostList } from '@gofull/blog/components';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { BRAND } from '@/lib/brand';
import { toPostListItem, type IListPost } from '@gofull/blog/lib/postList';
import { SITE_NAME, TAG_INDEX_THRESHOLD } from '@/lib/constants';

interface ITagPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ITagPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  const posts = await sanityFetch<IListPost[]>(postsByTag, { tag }).catch(() => []);
  const noindex = posts.length < TAG_INDEX_THRESHOLD;

  return buildPageMetadata(BRAND, {
    title: '#' + tag,
    description: 'Bitcoin guides tagged "' + tag + '" on ' + SITE_NAME + '.',
    path: '/blog/tag/' + slug,
    robots: noindex ? { index: false, follow: true } : undefined,
  });
}

export default async function TagPage({ params }: ITagPageProps) {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  const posts = await sanityFetch<IListPost[]>(postsByTag, { tag }).catch(() => []);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">
        Guides tagged &ldquo;{tag}&rdquo;
      </h1>
      <PostList className="mt-12" items={posts.map((post) => toPostListItem(post))} />
    </div>
  );
}
