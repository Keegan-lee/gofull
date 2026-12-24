import { DEFAULT_LOCALE, type Locale } from '../lib/i18n';
import { UI, joinList } from '../lib/ui';

interface IAffiliateDisclosureProps {
  partnerNames?: string[];
  /** Site-specific risk sentence, e.g. "Bitcoin's price can fall fast and you can lose money." */
  riskLine: string;
  className?: string;
  locale?: Locale;
}

/**
 * Affiliate disclosure note shown on every post that contains partner links,
 * followed by the site's risk line.
 */
export function AffiliateDisclosure({ partnerNames = [], riskLine, className = '', locale = DEFAULT_LOCALE }: IAffiliateDisclosureProps) {
  if (partnerNames.length === 0) return null;

  return (
    <aside
      className={`max-w-[70ch] rounded-panel bg-highlight px-5 py-4 font-ui text-[15px] leading-relaxed text-on-highlight ${className}`}
      role="note"
      aria-label={UI[locale].affiliateDisclosure}
    >
      <p>{UI[locale].affiliateNote(joinList(locale, partnerNames))}</p>
      <p className="mt-1 font-semibold">{riskLine}</p>
    </aside>
  );
}
