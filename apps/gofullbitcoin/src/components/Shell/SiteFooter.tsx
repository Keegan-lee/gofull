import Link from 'next/link';
import { SITE_NAME, SITE_URL, PUBLISHER, SISTER_SITE } from '@/lib/constants';

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-800 bg-gray-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold text-amber-500">₿ {SITE_NAME}</p>
            <p className="mt-2 text-sm text-gray-400">
              Bitcoin-only. No altcoins, no distractions. Sovereign money for everyone.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/blog" className="text-gray-300 hover:text-amber-500">Blog</Link></li>
              <li><Link href="/disclosures" className="text-gray-300 hover:text-amber-500">Disclosures</Link></li>
              <li><a href={`${SITE_URL}/llms.txt`} className="text-gray-300 hover:text-amber-500">llms.txt</a></li>
              <li><a href={`${SITE_URL}/feed/blog`} className="text-gray-300 hover:text-amber-500">RSS Feed</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">More Crypto</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={SISTER_SITE.url} className="text-gray-300 hover:text-amber-500" rel="noopener">
                  {SISTER_SITE.name}
                </a>
                <span className="ml-1 text-xs text-gray-500">(multi-asset)</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} {PUBLISHER}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
