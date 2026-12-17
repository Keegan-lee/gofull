interface ISisterSiteLinkProps {
  siteName: string;
  siteUrl: string;
  description: string;
  className?: string;
}

/**
 * Plain cross-site line used for contextual links between GoFullCrypto and
 * GoFullBitcoin: the description, then the sister site's name as a link.
 */
export function SisterSiteLink({ siteName, siteUrl, description, className = '' }: ISisterSiteLinkProps) {
  return (
    <p className={`font-ui text-base text-ink-muted ${className}`}>
      {description}{' '}
      <a href={siteUrl} className="link font-medium text-link" rel="noopener">
        {siteName}
      </a>
    </p>
  );
}
