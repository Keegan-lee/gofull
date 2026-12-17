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
        { label: 'The path', href: '/#path' },
        { label: 'Wallets', href: categoryHref(categories, WALLETS_CATEGORY_SLUGS) },
        { label: 'Comparisons', href: categoryHref(categories, COMPARISONS_CATEGORY_SLUGS) },
        { label: 'Stack', href: '/#stack' },
        { label: 'Disclosures', href: '/disclosures' },
      ]}
      sister={{ label: `Wider crypto: ${SISTER_SITE.name}`, href: SISTER_SITE.url }}
    />
  );
}
