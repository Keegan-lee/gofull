import type { Metadata } from 'next';
import { GlossaryIndex, JsonLdScript } from '@gofull/blog/components';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { buildBreadcrumbJsonLd, buildGlossaryJsonLd } from '@gofull/blog/lib/jsonLd';
import { localePath, toLocale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { brandFor } from '@/lib/brand';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { glossaryFor } from '@/lib/glossary-i18n';

interface IPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const glossary = glossaryFor(locale);
  return buildPageMetadata(brandFor(locale), { title: glossary.title, description: glossary.intro, path: '/glossary', locale });
}

export default async function GlossaryPage({ params }: IPageProps) {
  const locale = toLocale((await params).locale);
  const { terms, title, intro } = glossaryFor(locale);
  return (
    <>
      <JsonLdScript data={buildGlossaryJsonLd({ name: title, siteUrl: SITE_URL, description: intro, terms, locale })} />
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: SITE_NAME, url: SITE_URL + localePath(locale, '/') },
          { name: title, url: SITE_URL + localePath(locale, '/glossary') },
        ])}
      />
      <GlossaryIndex title={title} intro={intro} terms={terms} locale={locale} strings={UI[locale]} />
    </>
  );
}
