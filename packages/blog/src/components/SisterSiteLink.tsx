interface ISisterSiteLinkProps {
  siteName: string;
  siteUrl: string;
  description: string;
  className?: string;
}

/**
 * Above-board cross-site linking component.
 * Used for contextual links between GoFullCrypto and GoFullBitcoin.
 */
export function SisterSiteLink({ siteName, siteUrl, description, className = '' }: ISisterSiteLinkProps) {
  return (
    <div
      className={`rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-800 ${className}`}
    >
      <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        From our sister site
      </p>
      <a
        href={siteUrl}
        className="mt-1 block text-sm font-semibold text-gray-900 hover:underline dark:text-gray-100"
        rel="noopener"
      >
        {siteName}
      </a>
      <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}
