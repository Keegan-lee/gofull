import type { ISidebarCta } from '../types';

interface IPostSidebarProps {
  cta: ISidebarCta | null;
  slug: string;
  title: string;
  className?: string;
  accentColor?: string;
  accentBg?: string;
}

/**
 * Sticky right rail: contextual CTA card. The CTA is Sanity-driven via the
 * resolution chain (post override → category → country → site default).
 */
export function PostSidebar({
  cta,
  slug,
  title,
  className = '',
  accentColor = 'bg-emerald-600',
  accentBg = 'bg-emerald-50',
}: IPostSidebarProps) {
  if (!cta) return null;

  return (
    <aside className={`min-w-0 flex-1 basis-[270px] ${className}`} aria-label="Sidebar">
      <div className="sticky top-24 flex max-h-[calc(100dvh-8rem)] flex-col gap-5 overflow-y-auto">
        <div
          data-track-view
          data-track-block="sidebarCta"
          data-track-id={cta.ctaUrl}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md dark:border-gray-700 dark:bg-gray-900"
        >
          {cta.eyebrow && (
            <div className={`px-5 py-3 ${accentColor}`}>
              <p className="text-xs font-bold uppercase tracking-wider text-white">
                {cta.eyebrow}
              </p>
            </div>
          )}
          <div className="p-5">
            <h2 className="text-lg font-bold leading-tight text-gray-950 dark:text-gray-100">
              {cta.heading}
            </h2>
            {cta.body && (
              <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                {cta.body}
              </p>
            )}
            <a
              href={cta.ctaUrl}
              data-track-block="sidebarCta"
              data-track-id={cta.ctaUrl}
              className={`mt-4 flex h-11 items-center justify-center rounded-lg text-sm font-bold text-white transition-opacity hover:opacity-90 ${accentColor}`}
            >
              {cta.ctaLabel}
            </a>
            {cta.secondaryLabel && cta.secondaryUrl && (
              <a
                href={cta.secondaryUrl}
                data-track-block="sidebarCta"
                data-track-id={cta.secondaryUrl}
                className="mt-2.5 block text-center text-sm font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-400"
              >
                {cta.secondaryLabel}
              </a>
            )}
          </div>
        </div>

        <div className={`rounded-xl border border-gray-200 p-5 dark:border-gray-700 ${accentBg} dark:bg-gray-800`}>
          <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
            Share this article
          </h2>
          <div className="flex gap-2">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300"
              data-track-block="share"
              data-track-id="twitter"
            >
              Twitter/X
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
