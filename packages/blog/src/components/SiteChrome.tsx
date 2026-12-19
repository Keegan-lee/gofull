import Link from 'next/link';
import type { ReactNode } from 'react';

export interface INavItem {
  label: string;
  href: string;
}

interface ISiteHeaderProps {
  /** The brand lockup, e.g. Go<span>Full</span>Bitcoin. */
  wordmark: ReactNode;
  nav: INavItem[];
  /** Optional plain-text link to the sister site, shown last and quieter. Omit it to leave it out. */
  sister?: { label: string; href: string };
}

/**
 * Solid paper header, sticky, with a bottom rule. Below lg the links fold
 * into a native <details> menu, so no client JavaScript is needed.
 */
export function SiteHeader({ wordmark, nav, sister }: ISiteHeaderProps) {
  const links = (
    <>
      {nav.map((item) => (
        <Link key={item.href + item.label} href={item.href} className="link-quiet text-ink">
          {item.label}
        </Link>
      ))}
      {sister && (
        <a href={sister.href} rel="noopener" className="link-quiet text-ink-muted">
          {sister.label}
        </a>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 h-(--header-height) border-b border-rule bg-paper">
      <div className="mx-auto flex h-full max-w-page items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-display text-[1.375rem] font-extrabold leading-none text-ink">
          {wordmark}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 font-ui text-[15px] lg:flex">
          {links}
        </nav>

        <details className="group lg:hidden">
          <summary className="cursor-pointer list-none rounded-control border border-rule px-3 py-1.5 font-ui text-[15px] text-ink transition-colors hover:bg-surface [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <nav
            aria-label="Main"
            className="absolute inset-x-0 top-full flex flex-col gap-4 border-b border-rule bg-paper px-4 py-6 font-ui text-lg sm:px-6"
          >
            {links}
          </nav>
        </details>
      </div>
    </header>
  );
}

interface ISiteFooterProps {
  siteName: string;
  siteUrl: string;
  publisher: string;
  /** Optional sister-site link at the end of the link row. Omit it to leave it out. */
  sister?: { name: string; url: string };
}

/** Ink footer: one sentence, one row of links, the copyright line. */
export function SiteFooter({ siteName, siteUrl, publisher, sister }: ISiteFooterProps) {
  const links = [
    { label: 'Guides', href: '/blog' },
    { label: 'Disclosures', href: '/disclosures' },
    { label: 'RSS', href: `${siteUrl}/feed/blog` },
    { label: 'llms.txt', href: `${siteUrl}/llms.txt` },
  ];

  return (
    <footer className="mt-28 bg-ink text-paper">
      <div className="mx-auto max-w-page px-4 py-12 sm:px-6 lg:px-8">
        <p className="max-w-[60ch] font-serif text-lg leading-relaxed">
          {siteName} is published by {publisher.replace(/\.$/, '')}. Some links pay us a commission.{' '}
          <Link href="/disclosures" className="link">
            See disclosures.
          </Link>
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-ui text-[15px]">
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
        <p className="mt-12 font-ui text-sm text-paper/70">
          &copy; {new Date().getFullYear()} {publisher}
        </p>
      </div>
    </footer>
  );
}
