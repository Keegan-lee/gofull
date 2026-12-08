import Link from 'next/link';
import { SITE_NAME, SISTER_SITE } from '@/lib/constants';

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b border-gray-800 bg-gray-950/95 backdrop-blur"
      style={{ height: 'var(--header-height)' }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-amber-500">
          ₿ {SITE_NAME}
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/blog" className="text-gray-300 hover:text-amber-500">
            Blog
          </Link>
          <Link href="/disclosures" className="text-gray-300 hover:text-amber-500">
            Disclosures
          </Link>
          <a
            href={SISTER_SITE.url}
            className="text-gray-500 hover:text-amber-500"
            rel="noopener"
          >
            {SISTER_SITE.name} &rarr;
          </a>
        </nav>
      </div>
    </header>
  );
}
