interface IAffiliateDisclosureProps {
  partnerNames?: string[];
  className?: string;
}

/**
 * Affiliate disclosure banner shown on every post that contains partner links.
 * Also shows a financial/not-advice disclaimer.
 */
export function AffiliateDisclosure({ partnerNames = [], className = '' }: IAffiliateDisclosureProps) {
  if (partnerNames.length === 0) return null;

  return (
    <aside
      className={`rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200 ${className}`}
      role="note"
      aria-label="Affiliate disclosure"
    >
      <p className="font-semibold">Affiliate Disclosure</p>
      <p className="mt-1">
        This article contains affiliate links to{' '}
        {partnerNames.join(', ')}. If you sign up or purchase through these links, we may earn a
        commission at no extra cost to you. This does not influence our editorial opinions.
      </p>
      <p className="mt-2 text-xs text-amber-700 dark:text-amber-400">
        <strong>Not financial advice.</strong> Cryptocurrency involves risk. Do your own research
        before making any investment decisions.
      </p>
    </aside>
  );
}
