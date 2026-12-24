import { DEFAULT_LOCALE, PREFIXED_LOCALES } from './i18n';

/** Social image routes keep their internal /en/ path, because Next.js writes og:image URLs from it. */
const SOCIAL_IMAGE = /\/(opengraph|twitter)-image(?:-[\w-]+)?(?:\/|$)/;

/** Dotted paths that are routes inside app/[locale], not static files. */
const LOCALIZED_FILES = new Set(['/llms.txt']);

export type LocaleRoute =
  | { action: 'next' }
  | { action: 'redirect'; pathname: string }
  | { action: 'rewrite'; pathname: string };

/**
 * Language routing for both sites, as a pure function of the request path so
 * it can be tested; each app's src/proxy.ts turns it into a response.
 *
 * Every page lives under app/[locale]: English stays unprefixed (/glossary is
 * rewritten to /en/glossary), the other languages keep their prefix
 * (/fr/glossary), and /en/... redirects to the unprefixed URL so each page has
 * one address. There is no automatic redirect by browser language: readers
 * choose from the language menu, and search engines see every version at a
 * stable URL.
 */
export function routeLocale(pathname: string): LocaleRoute {
  const first = pathname.split('/')[1] ?? '';

  if ((PREFIXED_LOCALES as readonly string[]).includes(first)) return { action: 'next' };

  if (first === DEFAULT_LOCALE) {
    if (SOCIAL_IMAGE.test(pathname)) return { action: 'next' };
    return { action: 'redirect', pathname: pathname.slice(DEFAULT_LOCALE.length + 1) || '/' };
  }

  // Static files from public/ and app/ icons are served as they are.
  if (/\.\w+$/.test(pathname) && !LOCALIZED_FILES.has(pathname)) return { action: 'next' };

  return { action: 'rewrite', pathname: '/' + DEFAULT_LOCALE + (pathname === '/' ? '' : pathname) };
}
