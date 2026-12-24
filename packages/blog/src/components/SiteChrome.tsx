import Link from 'next/link';
import type { ReactNode } from 'react';
import { DEFAULT_LOCALE, localePath, type Locale } from '../lib/i18n';
import { discoveryPaths } from '../lib/metadata';
import { UI, type IUiStrings } from '../lib/ui';
import { LanguageMenu } from './LanguageMenu';

export interface INavItem {
  label: string;
  href: string;
}

interface ISiteHeaderProps {
  /** The brand lockup: mark plus site name. */
  wordmark: ReactNode;
  nav: INavItem[];
  /** The one header action, e.g. "Start the path". Shown as a small button from lg up and at the top of the menu below. */
  action?: INavItem;
  /** Optional plain-text link to the sister site, shown last and quieter. Omit it to leave it out. */
  sister?: { label: string; href: string };
  locale?: Locale;
  strings?: IUiStrings;
}

/**
 * Solid paper header, sticky, with a bottom rule that fills with the brand
 * colour as the page scrolls. Below lg the links fold into a native <details>
 * menu, so no client JavaScript is needed.
 */
export function SiteHeader({ wordmark, nav, action, sister, locale = DEFAULT_LOCALE, strings = UI[locale] }: ISiteHeaderProps) {
  const links = nav.map((item) => (
    <Link key={item.href + item.label} href={item.href} className="link-quiet whitespace-nowrap text-ink">
      {item.label}
    </Link>
  ));

  const sisterLink = (extra = '') =>
    sister && (
      <a href={sister.href} rel="noopener" className={`link-quiet whitespace-nowrap text-ink-muted ${extra}`}>
        {sister.label}
      </a>
    );

  return (
    <header className="sticky top-0 z-40 h-(--header-height) border-b border-rule bg-paper">
      <div className="mx-auto flex h-full max-w-page items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href={localePath(locale, '/')}
          className="display shrink-0 text-[1.3125rem] font-bold leading-none text-ink"
          aria-label={strings.home}
        >
          {wordmark}
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          <nav aria-label={strings.mainNav} className="flex items-center gap-5 font-ui text-[15px] font-medium xl:gap-7">
            {links}
            {/* The sister link needs the room it gets from xl; below that it lives in the footer. */}
            {sisterLink('hidden xl:inline')}
          </nav>
          <LanguageMenu label={strings.language} />
          {action && (
            <Link href={action.href} className="btn btn-sm">
              {action.label}
            </Link>
          )}
        </div>

        <details className="group lg:hidden">
          <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-control border border-rule bg-surface px-4 font-ui text-[15px] font-medium text-ink transition-colors hover:border-ink [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span className="absolute inset-x-0 top-0 h-0.5 rounded bg-ink transition-transform group-open:translate-y-1 group-open:rotate-45" />
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded bg-ink transition-transform group-open:-translate-y-1 group-open:-rotate-45" />
            </span>
            <span className="group-open:hidden">{strings.menu}</span>
            <span className="hidden group-open:inline">{strings.close}</span>
          </summary>
          <nav
            aria-label={strings.mainNav}
            className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-var(--header-height))] flex-col gap-5 overflow-y-auto border-b border-rule bg-paper px-4 pt-6 pb-8 font-ui text-xl font-medium sm:px-6"
          >
            {action && (
              <Link href={action.href} className="btn self-start">
                {action.label}
              </Link>
            )}
            {links}
            {sisterLink()}
            <LanguageMenu label={strings.language} variant="inline" className="mt-2 border-t border-rule pt-5 text-base" />
          </nav>
        </details>
      </div>
      <span aria-hidden="true" className="scroll-progress" />
    </header>
  );
}

interface ISiteFooterProps {
  siteName: string;
  siteUrl: string;
  publisher: string;
  /** Mark shown above the closing sentence, drawn for a dark ground. */
  mark?: ReactNode;
  /** The site's risk line, repeated once in the footer. */
  riskLine?: string;
  /** Optional sister-site link at the end of the link row. Omit it to leave it out. */
  sister?: { name: string; url: string };
  /** The site name as drawn in the lockup, when it is more than plain text. Defaults to siteName. */
  name?: ReactNode;
  locale?: Locale;
  strings?: IUiStrings;
}

/** Night footer: mark and name, one sentence, the risk line, one row of links, the copyright line. */
export function SiteFooter({
  siteName,
  siteUrl,
  publisher,
  mark,
  riskLine,
  sister,
  name,
  locale = DEFAULT_LOCALE,
  strings = UI[locale],
}: ISiteFooterProps) {
  const discovery = discoveryPaths(locale);
  const base = siteUrl.replace(/\/$/, '');
  const links = [
    { label: strings.guides, href: localePath(locale, '/blog') },
    { label: strings.glossary, href: localePath(locale, '/glossary') },
    { label: strings.disclosures, href: localePath(locale, '/disclosures') },
    { label: 'RSS', href: base + discovery.rss },
    { label: 'llms.txt', href: base + discovery.llms },
  ];

  return (
    <footer className="on-night mt-28">
      <div className="mx-auto max-w-page px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="display flex items-center gap-3 text-2xl font-bold text-on-night">
              {mark}
              {name ?? siteName}
            </p>
            <p className="mt-6 max-w-[52ch] font-serif text-lg leading-relaxed text-on-night">
              {strings.publishedBy(siteName, publisher.replace(/\.$/, ''))} {strings.someLinksPay}{' '}
              <Link href={localePath(locale, '/disclosures')} className="link">
                {strings.seeDisclosures}
              </Link>
            </p>
            {riskLine && <p className="mt-3 font-ui text-[15px] text-on-night-muted">{riskLine}</p>}
          </div>
          <nav aria-label={strings.footerNav} className="lg:col-span-4 lg:col-start-9">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 font-ui text-[15px] font-medium">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="link-quiet">
                    {link.label}
                  </a>
                </li>
              ))}
              {sister && (
                <li>
                  <a href={sister.url} rel="noopener" className="link-quiet">
                    {sister.name}
                  </a>
                </li>
              )}
            </ul>
            <LanguageMenu label={strings.language} variant="inline" className="mt-8 border-t border-night-rule pt-5 font-ui text-[15px]" />
          </nav>
        </div>
        <p className="mt-16 border-t border-night-rule pt-6 font-ui text-sm text-on-night-muted">
          &copy; {new Date().getFullYear()} {publisher}
        </p>
      </div>
    </footer>
  );
}
