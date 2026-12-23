'use client';

import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_INFO, localeFromPath, localePath, stripLocale, type Locale } from '../lib/i18n';

interface ILanguageMenuProps {
  /** Accessible name and visible heading, e.g. "Language". */
  label: string;
  /** inline: a row of links (mobile menu, footer). menu: a small native disclosure (desktop header). */
  variant?: 'menu' | 'inline';
  className?: string;
}

/**
 * Links to the current page in every language. Pages that exist in all
 * languages (home, glossary, disclosures) switch in place; a guide that has
 * no translation sends the reader to its original.
 */
export function LanguageMenu({ label, variant = 'menu', className = '' }: ILanguageMenuProps) {
  const pathname = usePathname() || '/';
  const current = localeFromPath(pathname);
  const rest = stripLocale(pathname);

  const links = LOCALES.map((locale: Locale) => {
    const info = LOCALE_INFO[locale];
    const active = locale === current;
    return (
      <a
        key={locale}
        href={localePath(locale, rest)}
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
