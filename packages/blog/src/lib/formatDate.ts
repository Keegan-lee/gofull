/**
 * Formats a Sanity date ("2026-03-12") or datetime as "12 March 2026".
 * Uses en-CA month names, assembled day-first. Dates are read in UTC so a
 * date-only value never shifts to the previous day.
 */
export function formatDate(value?: string | null): string {
  if (!value) return '';
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value);
  if (Number.isNaN(date.getTime())) return value;

  const parts = new Intl.DateTimeFormat('en-CA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? '';

  return `${part('day')} ${part('month')} ${part('year')}`;
}
