import { SiteFooter as SharedSiteFooter } from '@gofull/blog/components';
import type { Locale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { SITE_NAME, SITE_URL, PUBLISHER } from '@/lib/constants';
import { siteCopy } from '@/content';
import { BrandMark } from './BrandMark';
import { SiteName } from './SiteName';

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <SharedSiteFooter
      locale={locale}
      strings={UI[locale]}
      siteName={SITE_NAME}
      siteUrl={SITE_URL}
      publisher={PUBLISHER}
      mark={<BrandMark size={36} tone="dark" />}
      riskLine={siteCopy(locale).riskLine}
      name={<SiteName />}
    />
  );
}
