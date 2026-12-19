import type { ICta } from '../types';
import { PartnerLogo } from './PartnerLogo';

interface IBlogCTAProps {
  cta: ICta | null;
  /** Logo of the partner the CTA links to (a /go/<partner> link), if any. */
  partnerLogo?: { src: string; name: string } | null;
  className?: string;
}

/**
 * Bottom-of-post call to action: an ink band with paper text and a brand
 * button. Fully Sanity-driven via the CTA resolution chain.
 */
export function BlogCTA({ cta, partnerLogo, className = '' }: IBlogCTAProps) {
  if (!cta) return null;

  return (
    <section
      aria-labelledby="blog-next-step"
      data-track-view
      data-track-block="bottomCta"
      data-track-id={cta.ctaUrl}
      className={`mt-18 rounded-panel bg-ink px-6 py-12 text-paper sm:px-12 ${className}`}
    >
      {partnerLogo && <PartnerLogo src={partnerLogo.src} name={partnerLogo.name} size={56} className="mb-6" />}
      <h2
        id="blog-next-step"
        className="max-w-[24ch] font-display text-3xl font-bold leading-tight text-paper"
      >
        {cta.heading}
      </h2>
      {cta.body && (
        <p className="mt-4 max-w-[60ch] font-serif text-lg leading-relaxed text-paper/85">{cta.body}</p>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a href={cta.ctaUrl} data-track-block="bottomCta" data-track-id={cta.ctaUrl} className="btn">
          {cta.ctaLabel}
        </a>
        {cta.secondaryLabel && cta.secondaryUrl && (
          <a
            href={cta.secondaryUrl}
            data-track-block="bottomCta"
            data-track-id={cta.secondaryUrl}
            className="link font-ui text-paper"
          >
            {cta.secondaryLabel}
          </a>
        )}
      </div>
    </section>
  );
}
