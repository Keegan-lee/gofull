import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GlossaryTermView, JsonLdScript } from '@gofull/blog/components';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { buildBreadcrumbJsonLd, buildDefinedTermJsonLd } from '@gofull/blog/lib/jsonLd';
import { createGlossaryMatcher, glossaryHref, mentionsTerm } from '@gofull/blog/lib/glossary';
import { postsWithTextQuery } from '@gofull/blog/lib/queries';
import { toPostListItem, type IListPost } from '@gofull/blog/lib/postList';
import { sanityFetch } from '@/lib/sanity/client';
import { imageFor } from '@/lib/sanity/image';
import { BRAND } from '@/lib/brand';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { GLOSSARY, GLOSSARY_TITLE } from '@/lib/glossary';

export const revalidate = 3600;
export const dynamicParams = false;

const matcher = createGlossaryMatcher(GLOSSARY);

interface IPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return GLOSSARY.map((term) => ({ slug: term.slug }));
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  const { slug } = await params;
  const term = matcher.terms.get(slug);
  if (!term) return { title: 'Not found' };
  return buildPageMetadata(BRAND, {
    title: term.term + ': what it means',
    description: term.short,
    path: glossaryHref(term.slug),
  });
}

export default async function GlossaryTermPage({ params }: IPageProps) {
  const { slug } = await params;
  const term = matcher.terms.get(slug);
  if (!term) notFound();

  const posts = await sanityFetch<Array<IListPost & { text?: string | null }>>(postsWithTextQuery).catch(() => []);
  const mentions = posts
    .filter((post) => post.text && mentionsTerm(post.text, term))
    .map((post) => toPostListItem(post, (cover) => imageFor(cover, 1200)));

  return (
    <>
      <JsonLdScript data={buildDefinedTermJsonLd({ siteUrl: SITE_URL, setName: GLOSSARY_TITLE, term })} />
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: SITE_NAME, url: SITE_URL },
          { name: GLOSSARY_TITLE, url: SITE_URL + '/glossary' },
          { name: term.term, url: SITE_URL + glossaryHref(term.slug) },
        ])}
      />
      <GlossaryTermView
        term={term}
        terms={GLOSSARY}
        matcher={matcher}
        mentions={mentions}
        glossaryTitle={GLOSSARY_TITLE}
        siteName={SITE_NAME}
        siteUrl={SITE_URL}
      />
    </>
  );
}
