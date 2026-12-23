import { DEFAULT_LOCALE, LOCALE_INFO, type Locale } from './i18n';

/**
 * Formats a Sanity date ("2026-03-12") or datetime as "12 March 2026" in the
 * locale (12 mars 2026, 12 de marzo de 2026, 12 मार्च 2026). English keeps the
 * en-CA month names, assembled day-first. Dates are read in UTC so a date-only
 * value never shifts to the previous day.
 */
export function formatDate(value?: string | null, locale: Locale = DEFAULT_LOCALE): string {
  if (!value) return '';
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value);
  if (Number.isNaN(date.getTime())) return value;

  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
  if (locale !== DEFAULT_LOCALE) return new Intl.DateTimeFormat(LOCALE_INFO[locale].intl, options).format(date);

  const parts = new Intl.DateTimeFormat('en-CA', options).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '';
  return `${part('day')} ${part('month')} ${part('year')}`;
}
