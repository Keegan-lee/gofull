import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery, localeParams, sitemapCategoriesQuery } from '@gofull/blog/lib/queries';
import { buildLlmsTxt, type ILlmsSection } from '@gofull/blog/lib/llms';
import { TEXT_HEADERS } from '@gofull/blog/lib/sitemap';
import { compareText, toLocale, type Locale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { SITE_NAME, SITE_URL, SISTER_SITE } from '@/lib/constants';
import { lifeAreas } from '@/lib/pillars';
import type { IListPost } from '@gofull/blog/lib/postList';
import { slugOf } from '@gofull/blog/lib/slug';
import { glossaryHref } from '@gofull/blog/lib/glossary';
import { glossaryFor } from '@/lib/glossary-i18n';
import { siteCopy } from '@/content';

export const revalidate = 3600;

interface ILlmsCategory {
  slug: string;
  postCount: number;
  postCounts?: Partial<Record<Locale, number>>;
}

/** Links a pillar to its first category that has live guides in the language, if any. */
function categoryPath(categories: ILlmsCategory[], slugs: readonly string[], locale: Locale): string | null {
  const count = (c: ILlmsCategory) => (locale === 'en' ? c.postCount : (c.postCounts?.[locale] ?? 0));
  const match = slugs.find((slug) => categories.some((c) => c.slug === slug && count(c) > 0));
  return match ? '/blog/' + match : null;
}

/** llms.txt standard (llmstxt.org), one file per language: see packages/blog/src/lib/llms.ts. */
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const locale = toLocale((await params).locale);
  const copy = siteCopy(locale);
  const glossary = glossaryFor(locale);
  const [posts, categories] = await Promise.all([
    sanityFetch<IListPost[]>(allLivePostsQuery, localeParams(locale)).catch(() => [] as IListPost[]),
    sanityFetch<ILlmsCategory[]>(sitemapCategoriesQuery, localeParams(locale)).catch(() => [] as ILlmsCategory[]),
  ]);

  const sections: ILlmsSection[] = [
    {
      heading: copy.llms.areasHeading,
      links: lifeAreas(locale).map((area) => ({
        title: area.name,
        path: categoryPath(categories, area.categorySlugs, locale) ?? '/blog',
        description: area.description,
      })),
    },
  ];

  const body = buildLlmsTxt({
    siteName: SITE_NAME,
    siteUrl: SITE_URL,
    summary: copy.description,
    details: [copy.llms.details(SITE_NAME)],
    locale,
    guidesHeading: UI[locale].guides,
    sections: [
      {
        heading: copy.llms.mainPages,
        links: [
          { title: copy.llms.home, path: '/', description: copy.description },
          { title: copy.llms.allGuides, path: '/blog', description: copy.llms.everyGuide },
        ],
      },
      ...sections,
      {
        heading: glossary.title,
        links: [
          { title: glossary.title, path: '/glossary', description: copy.llms.everyTerm },
          ...[...glossary.terms]
            .sort((a, b) => compareText(locale, a.term, b.term))
            .map((term) => ({ title: term.term, path: glossaryHref(term.slug), description: term.short })),
        ],
      },
    ],
    posts: posts.map((post) => ({
      slug: slugOf(post.slug),
      title: post.title,
      excerpt: post.excerpt ?? undefined,
      categoryTitle: post.category?.title ?? undefined,
      language: locale,
    })),
    policies: [{ title: UI[locale].disclosuresTitle, path: '/disclosures', description: copy.llms.disclosures }],
    related: [{ title: SISTER_SITE.name, path: SISTER_SITE.url, description: copy.llms.sister }],
  });

  return new Response(body, { headers: TEXT_HEADERS });
}
