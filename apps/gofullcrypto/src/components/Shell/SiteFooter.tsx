import Link from 'next/link';
import { SITE_NAME, SITE_URL, PUBLISHER, SISTER_SITE } from '@/lib/constants';

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-12 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold text-emerald-600">{SITE_NAME}</p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Crypto news, guides, and reviews for Canadians and beyond.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/blog" className="text-gray-700 hover:text-emerald-600 dark:text-gray-300">Blog</Link></li>
              <li><Link href="/disclosures" className="text-gray-700 hover:text-emerald-600 dark:text-gray-300">Disclosures</Link></li>
              <li><a href={`${SITE_URL}/llms.txt`} className="text-gray-700 hover:text-emerald-600 dark:text-gray-300">llms.txt</a></li>
              <li><a href={`${SITE_URL}/feed/blog`} className="text-gray-700 hover:text-emerald-600 dark:text-gray-300">RSS Feed</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Sister Sites</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={SISTER_SITE.url} className="text-gray-700 hover:text-emerald-600 dark:text-gray-300" rel="noopener">
                  {SISTER_SITE.name}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-xs text-gray-500 dark:border-gray-700">
          &copy; {new Date().getFullYear()} {PUBLISHER}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
