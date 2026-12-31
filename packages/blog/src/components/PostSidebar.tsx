import type { ISidebarCta } from '../types';
import { partnerLinkRel } from '../lib/partnerLinks';
import { PartnerLogo } from './PartnerLogo';
import { DEFAULT_LOCALE, localePath, type Locale } from '../lib/i18n';
import { UI } from '../lib/ui';

interface IPostSidebarProps {
  cta: ISidebarCta | null;
  slug: string;
  title: string;
  /** Canonical site origin, e.g. SITE_URL. The share link is built from it and the slug. */
  siteUrl: string;
  /** Logo of the partner the sidebar CTA links to (a /go/<partner> link), if any. */
  partnerLogo?: { src: string; name: string } | null;
  className?: string;
  locale?: Locale;
}

/**
 * Sticky right rail: contextual CTA panel. The CTA is Sanity-driven via the
 * resolution chain (post override → category → country → site default).
 */
export function PostSidebar({ cta, slug, title, siteUrl, partnerLogo, className = '', locale = DEFAULT_LOCALE }: IPostSidebarProps) {
  if (!cta) return null;
  const strings = UI[locale];
  const shareUrl = siteUrl.replace(/\/$/, '') + localePath(locale, `/blog/${slug}`);

  return (
    <aside className={`min-w-0 ${className}`} aria-label={strings.sidebar}>
      <div className="sticky top-24 flex max-h-[calc(100dvh-8rem)] flex-col gap-6 overflow-y-auto">
        <div
          data-track-view
          data-track-block="sidebarCta"
          data-track-id={cta.ctaUrl}
          className="rounded-panel border border-rule bg-surface p-6 shadow-lift"
        >
          {partnerLogo && <PartnerLogo src={partnerLogo.src} name={partnerLogo.name} size={48} className="mb-4" />}
          <h2 className="display text-[1.375rem] font-bold leading-tight text-ink">{cta.heading}</h2>
          {cta.eyebrow && <p className="mt-1 font-ui text-sm text-ink-muted">{cta.eyebrow}</p>}
          {cta.body && (
            <p className="mt-3 font-serif text-base leading-relaxed text-ink">{cta.body}</p>
          )}
          <a
            href={cta.ctaUrl}
            rel={partnerLinkRel(cta.ctaUrl)}
            data-track-block="sidebarCta"
            data-track-id={cta.ctaUrl}
            className="btn mt-5 w-full"
          >
            {cta.ctaLabel}
          </a>
          {cta.secondaryLabel && cta.secondaryUrl && (
            <a
              href={cta.secondaryUrl}
              rel={partnerLinkRel(cta.secondaryUrl)}
              data-track-block="sidebarCta"
              data-track-id={cta.secondaryUrl}
              className="link mt-3 block text-center font-ui text-sm text-link"
            >
              {cta.secondaryLabel}
            </a>
          )}
        </div>

        <div className="rounded-panel border border-rule px-6 py-5 font-ui">
          <h2 className="text-[15px] font-semibold text-ink">{strings.shareThisGuide}</h2>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-2 inline-block text-sm text-link"
            data-track-block="share"
            data-track-id="twitter"
          >
            {strings.shareOnX}
          </a>
        </div>
      </div>
    </aside>
  );
}
