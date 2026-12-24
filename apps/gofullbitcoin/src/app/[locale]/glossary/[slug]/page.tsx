import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GlossaryTermView, JsonLdScript } from '@gofull/blog/components';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { buildBreadcrumbJsonLd, buildDefinedTermJsonLd } from '@gofull/blog/lib/jsonLd';
import { glossaryHref, mentionsTerm } from '@gofull/blog/lib/glossary';
import { LOCALES, localePath, toLocale, type Locale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { postsWithTextQuery } from '@gofull/blog/lib/queries';
import { toPostListItem, type IListPost } from '@gofull/blog/lib/postList';
import { imageFor } from '@/lib/sanity/image';
import { brandFor } from '@/lib/brand';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { glossaryFor } from '@/lib/glossary-i18n';
import { guidesIn } from '@/lib/guides';

export const revalidate = 3600;
export const dynamicParams = false;

interface IPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  return glossaryFor(toLocale(params.locale)).terms.map((term) => ({ slug: term.slug }));
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  const { slug, locale: raw } = await params;
  const locale = toLocale(raw);
  const term = glossaryFor(locale).matcher.terms.get(slug);
  if (!term) return { title: UI[locale].notFoundTitle };
  const languages: Partial<Record<Locale, string>> = {};
  for (const l of LOCALES) if (glossaryFor(l).matcher.terms.has(slug)) languages[l] = glossaryHref(slug);
  return buildPageMetadata(brandFor(locale), {
    title: UI[locale].whatItMeans(term.term),
    description: term.short,
    path: glossaryHref(term.slug),
    locale,
    languages,
  });
}

export default async function GlossaryTermPage({ params }: IPageProps) {
  const { slug, locale: raw } = await params;
  const locale = toLocale(raw);
  const { terms, matcher, title } = glossaryFor(locale);
  const term = matcher.terms.get(slug);
  if (!term) notFound();

  const { posts } = await guidesIn(postsWithTextQuery, locale);
  const mentions = (posts as Array<IListPost & { text?: string | null }>)
    .filter((post) => post.text && mentionsTerm(post.text, glossaryFor(toLocale(post.language)).matcher.terms.get(slug) ?? term))
    .map((post) => toPostListItem(post, (cover) => imageFor(cover, 1200), locale));

  return (
    <>
      <JsonLdScript data={buildDefinedTermJsonLd({ siteUrl: SITE_URL, setName: title, term, locale })} />
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: SITE_NAME, url: SITE_URL + localePath(locale, '/') },
          { name: title, url: SITE_URL + localePath(locale, '/glossary') },
          { name: term.term, url: SITE_URL + glossaryHref(term.slug, locale) },
        ])}
      />
      <GlossaryTermView
        term={term}
        terms={terms}
        matcher={matcher}
        mentions={mentions}
        glossaryTitle={title}
        siteName={SITE_NAME}
        siteUrl={SITE_URL}
        locale={locale}
        strings={UI[locale]}
      />
    </>
  );
}
