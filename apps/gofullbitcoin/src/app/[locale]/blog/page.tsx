import type { Metadata } from 'next';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery, allCategoriesQuery, localeParams } from '@gofull/blog/lib/queries';
import { PostList } from '@gofull/blog/components';
import { slugOf } from '@gofull/blog/lib/slug';
import { toPostListItem } from '@gofull/blog/lib/postList';
import { localePath, toLocale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { imageFor } from '@/lib/sanity/image';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { brandFor } from '@/lib/brand';
import { guidesIn } from '@/lib/guides';
import { siteCopy } from '@/content';
import type { ICategory } from '@gofull/blog/types';

interface IPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  return buildPageMetadata(brandFor(locale), {
    title: locale === 'en' ? 'Blog' : UI[locale].guides,
    description: siteCopy(locale).blogDescription,
    path: '/blog',
    locale,
  });
}

export default async function BlogIndexPage({ params }: IPageProps) {
  const locale = toLocale((await params).locale);
  const ui = UI[locale];
  const [{ posts, fallback }, categories] = await Promise.all([
    guidesIn(allLivePostsQuery, locale),
    sanityFetch<ICategory[]>(allCategoriesQuery, localeParams(locale)).catch(() => []),
  ]);

  const visibleCategories = categories.filter((c) => !c.railHidden);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">{ui.guides}</h1>
      {fallback && <p className="mt-6 font-ui text-lg text-ink-muted">{ui.englishFallback}</p>}

      {visibleCategories.length > 0 && (
        <nav className="mt-8" aria-label={ui.categories}>
          <ul className="flex flex-wrap gap-2">
            {visibleCategories.map((cat) => (
              <li key={cat._id}>
                <Link href={localePath(locale, `/blog/${slugOf(cat.slug)}`)} className="chip hover:bg-brand hover:text-on-brand">
                  {cat.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <PostList
        className="mt-12"
        items={posts.map((post) => toPostListItem(post, (c) => imageFor(c, 1200), locale))}
        lead
        locale={locale}
      />
    </div>
  );
}
