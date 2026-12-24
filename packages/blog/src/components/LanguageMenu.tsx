'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LOCALES, LOCALE_INFO, localeFromPath, localePath, stripLocale, type Locale } from '../lib/i18n';

interface ILanguageMenuProps {
  /** Accessible name and visible heading, e.g. "Language". */
  label: string;
  /** inline: a row of links (mobile menu, footer). menu: a small native disclosure (desktop header). */
  variant?: 'menu' | 'inline';
  className?: string;
}

/** The page's hreflang alternates, as { hreflang: path }. A translated guide has its own slug in each language. */
function readAlternates(): Record<string, string> {
  const out: Record<string, string> = {};
  document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((link) => {
    try {
      const url = new URL(link.href);
      out[link.hreflang] = url.pathname + url.search;
    } catch {
      // Ignore a malformed href.
    }
  });
  return out;
}

/**
 * Links to the current page in every language. Pages that exist in all
 * languages (home, glossary, disclosures) switch in place. A translated guide
 * links to its translation's own slug, read from the page's hreflang tags; a
 * guide that has no translation sends the reader to its original.
 */
export function LanguageMenu({ label, variant = 'menu', className = '' }: ILanguageMenuProps) {
  const pathname = usePathname() || '/';
  const current = localeFromPath(pathname);
  const rest = stripLocale(pathname);
  const [alternates, setAlternates] = useState<Record<string, string>>({});

  useEffect(() => {
    // Next updates <head> after a client navigation, so re-read when it changes.
    const update = () => setAlternates(readAlternates());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'hreflang'] });
    return () => observer.disconnect();
  }, [pathname]);

  const links = LOCALES.map((locale: Locale) => {
    const info = LOCALE_INFO[locale];
    const active = locale === current;
    return (
      <a
        key={locale}
        href={alternates[info.hreflang] ?? localePath(locale, rest)}
        hrefLang={info.hreflang}
        lang={info.htmlLang}
        aria-current={active ? 'true' : undefined}
        data-track-block="language"
        data-track-id={locale}
        className={
          variant === 'menu'
            ? `block rounded-control px-3 py-2 whitespace-nowrap transition-colors hover:bg-surface ${active ? 'font-semibold text-ink' : 'text-ink-muted hover:text-ink'}`
            : `link-quiet whitespace-nowrap ${active ? 'font-semibold' : ''}`
        }
      >
        {info.nativeName}
      </a>
    );
  });

  if (variant === 'inline') {
    return (
      <div role="group" aria-label={label} className={className}>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link, i) => (
            <li key={LOCALES[i]}>{link}</li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <details className={`group/lang relative ${className}`}>
      <summary
        aria-label={label}
        className="flex min-h-10 cursor-pointer list-none items-center gap-1.5 rounded-control px-2 font-ui text-[15px] font-medium text-ink transition-colors hover:bg-surface [&::-webkit-details-marker]:hidden"
      >
        <span lang={LOCALE_INFO[current].htmlLang}>{current.toUpperCase()}</span>
        <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform group-open/lang:rotate-180">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <nav
        aria-label={label}
        className="absolute right-0 top-full z-50 mt-2 min-w-40 rounded-panel border border-rule bg-paper p-1.5 font-ui text-[15px] shadow-lift"
      >
        {links}
      </nav>
    </details>
  );
}
