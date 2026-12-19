import { SiteFooter as SharedSiteFooter } from '@gofull/blog/components';
import { SITE_NAME, SITE_URL, PUBLISHER } from '@/lib/constants';

export function SiteFooter() {
  return <SharedSiteFooter siteName={SITE_NAME} siteUrl={SITE_URL} publisher={PUBLISHER} />;
}
