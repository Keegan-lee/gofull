interface IAffiliateDisclosureProps {
  partnerNames?: string[];
  /** Site-specific risk sentence, e.g. "Bitcoin's price can fall fast and you can lose money." */
  riskLine: string;
  className?: string;
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/**
 * Affiliate disclosure note shown on every post that contains partner links,
 * followed by the site's risk line.
 */
export function AffiliateDisclosure({ partnerNames = [], riskLine, className = '' }: IAffiliateDisclosureProps) {
  if (partnerNames.length === 0) return null;

  return (
    <aside
      className={`max-w-[70ch] rounded-panel border border-rule bg-surface px-5 py-4 font-ui text-[15px] leading-relaxed text-ink-muted ${className}`}
      role="note"
      aria-label="Affiliate disclosure"
    >
      <p>
        We earn a commission if you sign up with {joinNames(partnerNames)} through links on this page. It
        costs you nothing extra and doesn&rsquo;t change what we write.
      </p>
      <p className="mt-1 text-ink">{riskLine}</p>
    </aside>
  );
}
