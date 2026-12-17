/**
 * GROQ projections return `"slug": slug.current` (a string), while the shared
 * types describe `slug: { current }`. Accept either shape.
 */
export function slugOf(value: string | { current?: string | null } | null | undefined): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value.current ?? '';
}
