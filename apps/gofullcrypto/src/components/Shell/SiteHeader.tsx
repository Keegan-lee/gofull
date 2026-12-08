import Link from 'next/link';
import { SITE_NAME, SISTER_SITE } from '@/lib/constants';

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95"
      style={{ height: 'var(--header-height)' }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-emerald-600">
          {SITE_NAME}
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/blog" className="text-gray-700 hover:text-emerald-600 dark:text-gray-300">
            Blog
          </Link>
          <Link href="/disclosures" className="text-gray-700 hover:text-emerald-600 dark:text-gray-300">
            Disclosures
          </Link>
          <a
            href={SISTER_SITE.url}
            className="text-gray-500 hover:text-emerald-600 dark:text-gray-400"
            rel="noopener"
          >
            {SISTER_SITE.name} &rarr;
          </a>
        </nav>
      </div>
    </header>
  );
}
