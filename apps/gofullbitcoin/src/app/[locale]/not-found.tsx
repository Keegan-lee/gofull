'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localeFromPath, localePath } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';

export default function NotFound() {
  const locale = localeFromPath(usePathname() ?? '/');
  const ui = UI[locale];
  return (
    <div className="mx-auto max-w-page px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">{ui.notFoundTitle}</h1>
      <p className="mt-10 flex flex-wrap gap-4">
        <Link href={localePath(locale, '/blog')} className="btn">
          {ui.browseGuides}
        </Link>
        <Link href={localePath(locale, '/')} className="btn-ghost text-ink">
          {ui.goHome}
        </Link>
      </p>
    </div>
  );
}
