import type { ICta } from '../types';
import { partnerLinkRel } from '../lib/partnerLinks';
import { PartnerLogo } from './PartnerLogo';

interface IBlogCTAProps {
  cta: ICta | null;
  /** Logo of the partner the CTA links to (a /go/<partner> link), if any. */
  partnerLogo?: { src: string; name: string } | null;
  className?: string;
}

/**
 * Bottom-of-post call to action: a night panel with a brand button and an
 * optional outline button. Fully Sanity-driven via the CTA resolution chain.
 */
export function BlogCTA({ cta, partnerLogo, className = '' }: IBlogCTAProps) {
  if (!cta) return null;

  return (
    <section
      aria-labelledby="blog-next-step"
      data-track-view
      data-track-block="bottomCta"
      data-track-id={cta.ctaUrl}
      className={`on-night relative mt-18 overflow-hidden rounded-panel px-6 py-12 sm:px-12 sm:py-14 ${className}`}
    >
      {partnerLogo && <PartnerLogo src={partnerLogo.src} name={partnerLogo.name} size={56} className="mb-6" />}
      <h2
        id="blog-next-step"
        className="display max-w-[22ch] text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-bold leading-[1.08] text-on-night"
      >
        {cta.heading}
      </h2>
      {cta.body && (
        <p className="mt-4 max-w-[60ch] font-serif text-lg leading-relaxed text-on-night-muted">{cta.body}</p>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a href={cta.ctaUrl} rel={partnerLinkRel(cta.ctaUrl)} data-track-block="bottomCta" data-track-id={cta.ctaUrl} className="btn">
          {cta.ctaLabel}
        </a>
        {cta.secondaryLabel && cta.secondaryUrl && (
          <a
            href={cta.secondaryUrl}
            rel={partnerLinkRel(cta.secondaryUrl)}
            data-track-block="bottomCta"
            data-track-id={cta.secondaryUrl}
            className="btn-ghost"
          >
            {cta.secondaryLabel}
          </a>
        )}
      </div>
    </section>
  );
}
