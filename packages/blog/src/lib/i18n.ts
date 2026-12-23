/**
 * Languages for both sites.
 *
 * English is the default and keeps the unprefixed URLs it has always had
 * (/glossary). Every other language lives under its own prefix (/fr/glossary).
 * Each app's proxy.ts rewrites unprefixed requests to the internal /en segment,
 * so app/[locale] serves every language from one set of routes.
 *
 * Audiences: English for Canada, the US, the UK, Australia and India; French
 * for Canada; Spanish for Spain, Mexico and Central America; Hindi for India.
 * Content is written once per language for now, not per country.
 */
export const LOCALES = ['en', 'fr', 'es', 'hi'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
/** Locales served under a URL prefix. */
export const PREFIXED_LOCALES = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

export interface ILocaleInfo {
  /** BCP 47 tag for <html lang> and JSON-LD inLanguage. */
  htmlLang: string;
  /** hreflang value in <link rel="alternate"> and the sitemap. */
  hreflang: string;
  /** Open Graph locale, e.g. en_CA. */
  ogLocale: string;
  /** Locale used for dates, numbers and sorting. */
  intl: string;
  /** The language's own name, for the language menu. */
  nativeName: string;
  /** RSS <language>. */
  rssLanguage: string;
}

export const LOCALE_INFO: Record<Locale, ILocaleInfo> = {
  en: { htmlLang: 'en-CA', hreflang: 'en', ogLocale: 'en_CA', intl: 'en-CA', nativeName: 'English', rssLanguage: 'en-ca' },
  fr: { htmlLang: 'fr-CA', hreflang: 'fr', ogLocale: 'fr_CA', intl: 'fr-CA', nativeName: 'Français', rssLanguage: 'fr-ca' },
  es: { htmlLang: 'es', hreflang: 'es', ogLocale: 'es_MX', intl: 'es-MX', nativeName: 'Español', rssLanguage: 'es' },
  hi: { htmlLang: 'hi-IN', hreflang: 'hi', ogLocale: 'hi_IN', intl: 'hi-IN', nativeName: 'हिन्दी', rssLanguage: 'hi-in' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** The locale from a route param, or the default when it is missing or unknown. */
export function toLocale(value: unknown): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/**
 * A site path in a locale: localePath('fr', '/glossary') is '/fr/glossary',
 * localePath('en', '/glossary') stays '/glossary'. Hash-only, absolute and
 * already-prefixed paths are returned unchanged.
 */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  if (locale === DEFAULT_LOCALE) return path;
  if (localeFromPath(path) !== DEFAULT_LOCALE) return path;
  if (path === '/') return '/' + locale;
  if (path.startsWith('/#')) return '/' + locale + path.slice(1);
  return '/' + locale + path;
}

/** The locale a URL path is in, from its prefix. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/')[1];
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}

/** The path without its locale prefix: '/fr/glossary' becomes '/glossary', '/fr' becomes '/'. */
export function stripLocale(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (locale === DEFAULT_LOCALE) return pathname || '/';
  const rest = pathname.slice(locale.length + 1);
  return rest === '' ? '/' : rest;
}

function absolute(siteUrl: string, path: string): string {
  const base = siteUrl.replace(/\/$/, '');
  return path === '/' ? base : base + path;
}

/**
 * hreflang alternates for a path that exists in the given locales (all of them
 * by default), plus x-default pointing at English. Keys are hreflang values,
 * values absolute URLs, as Next.js metadata and sitemaps expect.
 */
export function languageAlternates(
  siteUrl: string,
  path: string,
  locales: readonly Locale[] = LOCALES,
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[LOCALE_INFO[locale].hreflang] = absolute(siteUrl, localePath(locale, path));
  if (locales.includes(DEFAULT_LOCALE)) languages['x-default'] = absolute(siteUrl, path);
  return languages;
}

/** Sorts strings the way the locale's readers expect. */
export function compareText(locale: Locale, a: string, b: string): number {
  return a.localeCompare(b, LOCALE_INFO[locale].intl, { sensitivity: 'base' });
}

/**
 * A post's slug in every language it exists in, keyed by locale, from its own
 * language and slug plus the translations query field.
 */
export function translationSlugs(
  language: string | null | undefined,
  slug: string,
  translations: ReadonlyArray<{ language?: string | null; slug?: string | null }> | null | undefined,
): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = { [toLocale(language)]: slug };
  for (const t of translations ?? []) {
    if (t.slug && isLocale(t.language)) out[t.language] = t.slug;
  }
  return out;
}
