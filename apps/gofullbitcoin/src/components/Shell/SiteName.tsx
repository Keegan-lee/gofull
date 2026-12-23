import { SITE_NAME } from '@/lib/constants';

/**
 * "GoFullBitcoin" as drawn in the lockup: the B of Bitcoin is the Bitcoin
 * sign (U+20BF, Bricolage's own glyph) in orange. Screen readers get the plain name.
 */
export function SiteName() {
  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">{SITE_NAME}</span>
      <span aria-hidden="true">
        GoFull<span className="text-brand">{'\u20bf'}</span>itcoin
      </span>
    </span>
  );
}
