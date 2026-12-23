import type { Metadata } from 'next';
import { postsByTag } from '@gofull/blog/lib/queries';
import { PostList } from '@gofull/blog/components';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { toLocale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { brandFor } from '@/lib/brand';
import { toPostListItem } from '@gofull/blog/lib/postList';
import { SITE_NAME, TAG_INDEX_THRESHOLD } from '@/lib/constants';
import { guidesIn } from '@/lib/guides';
import { siteCopy } from '@/content';

interface ITagPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: ITagPageProps): Promise<Metadata> {
  const { slug, locale: raw } = await params;
  const locale = toLocale(raw);
  const tag = decodeURIComponent(slug);
  const { posts, fallback } = await guidesIn(postsByTag, locale, { tag });
  const noindex = fallback || posts.length < TAG_INDEX_THRESHOLD;

  return buildPageMetadata(brandFor(locale), {
    title: '#' + tag,
    description: siteCopy(locale).tagDescription(tag, SITE_NAME),
    path: '/blog/tag/' + slug,
    locale,
    robots: noindex ? { index: false, follow: true } : undefined,
  });
}

export default async function TagPage({ params }: ITagPageProps) {
  const { slug, locale: raw } = await params;
  const locale = toLocale(raw);
  const tag = decodeURIComponent(slug);
  const { posts } = await guidesIn(postsByTag, locale, { tag });

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">{UI[locale].guidesTagged(tag)}</h1>
      <PostList className="mt-12" items={posts.map((post) => toPostListItem(post, undefined, locale))} locale={locale} />
    </div>
  );
}
