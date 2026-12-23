import { SiteHeader as SharedSiteHeader } from '@gofull/blog/components';
import { allCategoriesQuery } from '@gofull/blog/lib/queries';
import { categoryHref, type IPillarCategory } from '@gofull/blog/lib/pillars';
import { sanityFetch } from '@/lib/sanity/client';
import { COMPARISONS_CATEGORY_SLUGS, WALLETS_CATEGORY_SLUGS } from '@/lib/pillars';
import { SISTER_SITE } from '@/lib/constants';
import { Wordmark } from './Wordmark';

export async function SiteHeader() {
  const categories = await sanityFetch<IPillarCategory[]>(allCategoriesQuery).catch(() => []);

  return (
    <SharedSiteHeader
      wordmark={<Wordmark />}
      nav={[
        { label: 'Start here', href: '/#start' },
        { label: 'Wallets', href: categoryHref(categories, WALLETS_CATEGORY_SLUGS) },
        { label: 'Comparisons', href: categoryHref(categories, COMPARISONS_CATEGORY_SLUGS) },
        { label: 'Stack', href: '/#stack' },
        { label: 'Glossary', href: '/glossary' },
        { label: 'Disclosures', href: '/disclosures' },
      ]}
      action={{ label: 'See the stack', href: '/#stack' }}
      sister={{ label: `Bitcoin only? ${SISTER_SITE.name}`, href: SISTER_SITE.url }}
    />
  );
}
