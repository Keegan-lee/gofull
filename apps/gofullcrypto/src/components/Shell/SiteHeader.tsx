import { SiteHeader as SharedSiteHeader } from '@gofull/blog/components';
import { allCategoriesQuery, localeParams } from '@gofull/blog/lib/queries';
import { categoryHref, type IPillarCategory } from '@gofull/blog/lib/pillars';
import { localePath, type Locale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { sanityFetch } from '@/lib/sanity/client';
import { COMPARISONS_CATEGORY_SLUGS, WALLETS_CATEGORY_SLUGS } from '@/lib/pillars';
import { SISTER_SITE } from '@/lib/constants';
import { siteCopy } from '@/content';
import { Wordmark } from './Wordmark';

export async function SiteHeader({ locale }: { locale: Locale }) {
  const categories = await sanityFetch<IPillarCategory[]>(allCategoriesQuery, localeParams(locale)).catch(() => []);
  const copy = siteCopy(locale);
  const ui = UI[locale];
  const at = (path: string) => localePath(locale, path);

  return (
    <SharedSiteHeader
      locale={locale}
      strings={ui}
      wordmark={<Wordmark />}
      nav={[
        { label: copy.nav.startHere, href: at('/#start') },
        { label: copy.nav.wallets, href: categoryHref(categories, WALLETS_CATEGORY_SLUGS, locale) },
        { label: copy.nav.comparisons, href: categoryHref(categories, COMPARISONS_CATEGORY_SLUGS, locale) },
        { label: copy.nav.stack, href: at('/#stack') },
        { label: ui.glossary, href: at('/glossary') },
        { label: ui.disclosures, href: at('/disclosures') },
      ]}
      action={{ label: copy.seeTheStack, href: at('/#stack') }}
      sister={{ label: copy.nav.sister(SISTER_SITE.name), href: SISTER_SITE.url }}
    />
  );
}
