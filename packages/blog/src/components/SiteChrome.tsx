import Link from 'next/link';
import type { ReactNode } from 'react';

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
}

/**
 * Solid paper header, sticky, with a bottom rule that fills with the brand
 * colour as the page scrolls. Below lg the links fold into a native <details>
 * menu, so no client JavaScript is needed.
 */
export function SiteHeader({ wordmark, nav, action, sister }: ISiteHeaderProps) {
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
          href="/"
          className="display shrink-0 text-[1.3125rem] font-bold leading-none text-ink"
          aria-label="Home"
        >
          {wordmark}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 font-ui text-[15px] font-medium lg:flex xl:gap-7">
          {links}
          {/* The sister link needs the room it gets from xl; below that it lives in the footer. */}
          {sisterLink('hidden xl:inline')}
          {action && (
            <Link href={action.href} className="btn btn-sm ml-1">
              {action.label}
            </Link>
          )}
        </nav>

        <details className="group lg:hidden">
          <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-control border border-rule bg-surface px-4 font-ui text-[15px] font-medium text-ink transition-colors hover:border-ink [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span className="absolute inset-x-0 top-0 h-0.5 rounded bg-ink transition-transform group-open:translate-y-1 group-open:rotate-45" />
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded bg-ink transition-transform group-open:-translate-y-1 group-open:-rotate-45" />
            </span>
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <nav
            aria-label="Main"
            className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-var(--header-height))] flex-col gap-5 overflow-y-auto border-b border-rule bg-paper px-4 pt-6 pb-8 font-ui text-xl font-medium sm:px-6"
          >
            {action && (
              <Link href={action.href} className="btn self-start">
                {action.label}
              </Link>
            )}
            {links}
            {sisterLink()}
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
}

/** Night footer: mark and name, one sentence, the risk line, one row of links, the copyright line. */
export function SiteFooter({ siteName, siteUrl, publisher, mark, riskLine, sister, name }: ISiteFooterProps) {
  const links = [
    { label: 'Guides', href: '/blog' },
    { label: 'Glossary', href: '/glossary' },
    { label: 'Disclosures', href: '/disclosures' },
    { label: 'RSS', href: `${siteUrl}/feed/blog` },
    { label: 'llms.txt', href: `${siteUrl}/llms.txt` },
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
              {siteName} is published by {publisher.replace(/\.$/, '')}. Some links pay us a commission.{' '}
              <Link href="/disclosures" className="link">
                See disclosures.
              </Link>
            </p>
            {riskLine && <p className="mt-3 font-ui text-[15px] text-on-night-muted">{riskLine}</p>}
          </div>
          <nav aria-label="Footer" className="lg:col-span-4 lg:col-start-9">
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
          </nav>
        </div>
        <p className="mt-16 border-t border-night-rule pt-6 font-ui text-sm text-on-night-muted">
          &copy; {new Date().getFullYear()} {publisher}
        </p>
      </div>
    </footer>
  );
}
