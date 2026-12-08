import type { ICta, ISidebarCta } from '../types';

/**
 * CTA resolution chain: post override → category default → country default → site default.
 * Returns the first non-empty CTA found, or null.
 */
export function resolveCta(
  postOverride: ICta | null | undefined,
  categoryDefault: ICta | null | undefined,
  countryDefault: ICta | null | undefined,
  siteDefault: ICta | null | undefined,
): ICta | null {
  return postOverride ?? categoryDefault ?? countryDefault ?? siteDefault ?? null;
}

/**
 * Resolves sidebar CTA from category's custom sidebarCta object,
 * falling back to the resolved CTA document converted to sidebar format.
 */
export function resolveSidebarCta(
  categorySidebarCta: ISidebarCta | null | undefined,
  resolvedCta: ICta | null | undefined,
): ISidebarCta | null {
  if (
    categorySidebarCta?.heading?.trim() &&
    categorySidebarCta.ctaLabel?.trim() &&
    categorySidebarCta.ctaUrl?.trim()
  ) {
    return categorySidebarCta;
  }

  if (!resolvedCta) return null;

  return {
    heading: resolvedCta.heading,
    body: resolvedCta.body ?? undefined,
    ctaLabel: resolvedCta.ctaLabel,
    ctaUrl: resolvedCta.ctaUrl,
    secondaryLabel: resolvedCta.secondaryLabel ?? undefined,
    secondaryUrl: resolvedCta.secondaryUrl ?? undefined,
    tone: (resolvedCta.tone as ISidebarCta['tone']) ?? 'green',
  };
}
