import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { sanityFetch } from '@/lib/sanity/client';
import { authorBySlugQuery, localeParams, postsByAuthor, siteSettingsQuery } from '@gofull/blog/lib/queries';
import { buildAuthorJsonLd } from '@gofull/blog/lib/jsonLd';
import { JsonLdScript, PostList } from '@gofull/blog/components';
import { toPostListItem } from '@gofull/blog/lib/postList';
import { toLocale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { SITE_NAME, SITE_URL, PUBLISHER } from '@/lib/constants';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { brandFor } from '@/lib/brand';
import { guidesIn } from '@/lib/guides';
import type { IAuthor, ISiteSettings } from '@gofull/blog/types';

interface IAuthorPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: IAuthorPageProps): Promise<Metadata> {
  const { slug, locale: raw } = await params;
  const locale = toLocale(raw);
  const author = await sanityFetch<IAuthor | null>(authorBySlugQuery, localeParams(locale, { slug }));
  if (!author) return { title: UI[locale].notFoundTitle };

  return buildPageMetadata(brandFor(locale), {
    title: author.name,
    description: author.bio || UI[locale].articlesBy(author.name),
    path: '/blog/authors/' + slug,
    locale,
  });
}

export default async function AuthorPage({ params }: IAuthorPageProps) {
  const { slug, locale: raw } = await params;
  const locale = toLocale(raw);
  const ui = UI[locale];
  const [author, { posts }, settings] = await Promise.all([
    sanityFetch<IAuthor | null>(authorBySlugQuery, localeParams(locale, { slug })),
    guidesIn(postsByAuthor, locale, { author: slug }),
    sanityFetch<ISiteSettings | null>(siteSettingsQuery, localeParams(locale)).catch(() => null),
  ]);

  if (!author) notFound();

  const siteSettings: ISiteSettings = settings ?? {
    _id: 'siteSettings', _type: 'siteSettings', siteName: SITE_NAME, siteUrl: SITE_URL, publisher: PUBLISHER,
  };

  return (
    <>
      <JsonLdScript data={buildAuthorJsonLd(author, siteSettings, locale)} />
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">{author.name}</h1>
        {author.role && <p className="mt-2 font-ui text-lg text-ink-muted">{author.role}</p>}
        {author.bio && (
          <p className="mt-4 max-w-[60ch] font-serif text-xl leading-relaxed text-ink">{author.bio}</p>
        )}

        <h2 className="mt-16 display text-3xl font-bold leading-tight text-ink">{ui.guidesBy(author.name)}</h2>
        <PostList className="mt-8" items={posts.map((post) => toPostListItem(post, undefined, locale))} titleAs="h3" locale={locale} />
      </div>
    </>
  );
}
