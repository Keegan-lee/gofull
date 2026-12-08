import type { ICta } from '../types';

interface IBlogCTAProps {
  cta: ICta | null;
  className?: string;
  accentBg?: string;
}

/**
 * Bottom-of-post "Next step" card. Fully Sanity-driven via the CTA resolution chain.
 * Unlike FoodWeb's hardcoded CTA_COPY, all copy comes from the cta document.
 */
export function BlogCTA({ cta, className = '', accentBg = 'bg-emerald-900' }: IBlogCTAProps) {
  if (!cta) return null;

  return (
    <section
      aria-labelledby="blog-next-step"
      data-track-view
      data-track-block="bottomCta"
      data-track-id={cta.ctaUrl}
      className={`mt-12 overflow-hidden rounded-xl ${accentBg} ${className}`}
    >
      <div className="px-6 py-11 text-center sm:px-11">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">
          Next step
        </p>
        <h2
          id="blog-next-step"
          className="mx-auto mt-3 max-w-[24ch] text-balance text-3xl font-extrabold leading-tight tracking-tight text-white"
        >
          {cta.heading}
        </h2>
        {cta.body && (
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/90">
            {cta.body}
          </p>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={cta.ctaUrl}
            data-track-block="bottomCta"
            data-track-id={cta.ctaUrl}
            className="inline-flex h-12 items-center rounded-lg bg-white px-7 text-sm font-bold text-gray-900 transition-colors hover:bg-gray-100"
          >
            {cta.ctaLabel}
          </a>
          {cta.secondaryLabel && cta.secondaryUrl && (
            <a
              href={cta.secondaryUrl}
              data-track-block="bottomCta"
              data-track-id={cta.secondaryUrl}
              className="inline-flex h-12 items-center rounded-lg border-2 border-white/40 px-6 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              {cta.secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
