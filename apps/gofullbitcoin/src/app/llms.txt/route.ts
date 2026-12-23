import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery, sitemapCategoriesQuery } from '@gofull/blog/lib/queries';
import { buildLlmsTxt, type ILlmsSection } from '@gofull/blog/lib/llms';
import { TEXT_HEADERS } from '@gofull/blog/lib/sitemap';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from '@/lib/constants';
import { PATH_STAGES } from '@/lib/pillars';
import type { IListPost } from '@gofull/blog/lib/postList';
import { slugOf } from '@gofull/blog/lib/slug';
import { glossaryHref } from '@gofull/blog/lib/glossary';
import { GLOSSARY, GLOSSARY_TITLE } from '@/lib/glossary';

export const revalidate = 3600;

interface ILlmsCategory {
  slug: string;
  postCount: number;
}

/** Links a pillar to its first category that has live guides, if any. */
function categoryPath(categories: ILlmsCategory[], slugs: readonly string[]): string | null {
  const match = slugs.find((slug) => categories.some((c) => c.slug === slug && c.postCount > 0));
  return match ? '/blog/' + match : null;
}

/** llms.txt standard (llmstxt.org): see packages/blog/src/lib/llms.ts. */
export async function GET() {
  const [posts, categories] = await Promise.all([
    sanityFetch<IListPost[]>(allLivePostsQuery).catch(() => [] as IListPost[]),
    sanityFetch<ILlmsCategory[]>(sitemapCategoriesQuery).catch(() => [] as ILlmsCategory[]),
  ]);


  const sections: ILlmsSection[] = [
    {
      heading: 'The path to living on a bitcoin standard',
      links: PATH_STAGES.map((stage) => ({
        title: 'Stage ' + stage.number + ', ' + stage.name,
        path: categoryPath(categories, stage.categorySlugs) ?? '/blog',
        description: stage.description,
      })),
    },
  ];

  const body_ = buildLlmsTxt({
    siteName: SITE_NAME,
    siteUrl: SITE_URL,
    summary: SITE_DESCRIPTION,
    details: [
      SITE_NAME +
        ' is a Bitcoin-only publication for Canadians and global readers. Our guides cover buying and stacking bitcoin, holding your own keys, getting paid and spending, and keeping tax records. We do not cover altcoins.',
    ],
    sections: [
      {
        heading: 'Main pages',
        links: [
          { title: 'Home', path: '/', description: SITE_DESCRIPTION },
          { title: 'All guides', path: '/blog', description: 'every published guide' },
        ],
      },
      ...sections,
      {
        heading: GLOSSARY_TITLE,
        links: [
          { title: GLOSSARY_TITLE, path: '/glossary', description: 'every term, A to Z' },
          ...[...GLOSSARY]
            .sort((a, b) => a.term.localeCompare(b.term, 'en-CA'))
            .map((term) => ({ title: term.term, path: glossaryHref(term.slug), description: term.short })),
        ],
      },
    ],
    posts: posts.map((post) => ({
      slug: slugOf(post.slug),
      title: post.title,
      excerpt: post.excerpt ?? undefined,
      categoryTitle: post.category?.title ?? undefined,
    })),
    policies: [
      { title: 'Disclosures', path: '/disclosures', description: 'affiliate disclosures and financial disclaimers' },
    ],
  });

  return new Response(body_, { headers: TEXT_HEADERS });
}
