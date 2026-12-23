import { SiteFooter as SharedSiteFooter } from '@gofull/blog/components';
import { SITE_NAME, SITE_URL, PUBLISHER, SISTER_SITE } from '@/lib/constants';
import { RISK_LINE } from '@/lib/pillars';
import { BrandMark } from './BrandMark';

export function SiteFooter() {
  return (
    <SharedSiteFooter
      siteName={SITE_NAME}
      siteUrl={SITE_URL}
      publisher={PUBLISHER}
      mark={<BrandMark size={36} tone="dark" />}
      riskLine={RISK_LINE}
      sister={SISTER_SITE}
    />
  );
}
