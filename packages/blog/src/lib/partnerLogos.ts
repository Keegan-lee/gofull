/**
 * Official partner logos stored as static files in each app's
 * public/logos/partners/<slug>.png (512x512, used when the partner has no
 * logo uploaded in Sanity).
 */
export const STATIC_PARTNER_LOGO_SLUGS = ['shakepay', 'bitbox', 'koinly', 'bull-bitcoin', 'bitkey'] as const;

type SlugLike = string | { current?: string | null } | null | undefined;

export function slugString(slug: SlugLike): string | null {
  if (!slug) return null;
  if (typeof slug === 'string') return slug;
  return slug.current ?? null;
}

/** Static fallback logo path for a partner slug, or null when none is bundled. */
export function staticPartnerLogo(slug: SlugLike): string | null {
  const s = slugString(slug);
  if (!s) return null;
  return (STATIC_PARTNER_LOGO_SLUGS as readonly string[]).includes(s) ? `/logos/partners/${s}.png` : null;
}

/** Partner slug from an internal /go/<slug> CTA link, or null for other links. */
export function partnerSlugFromGoUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = /^\/go\/([a-z0-9-]+)\/?(?:[?#].*)?$/i.exec(url.trim());
  return match ? match[1].toLowerCase() : null;
}

export interface IPartnerLogoSource {
  slug?: SlugLike;
  logo?: { asset?: { _ref?: string } } | null;
}

/**
 * Picks the logo URL for a partner: the Sanity logo (via the app's image
 * helper) when one is uploaded, otherwise the bundled official logo.
 */
export function resolvePartnerLogo(
  partner: IPartnerLogoSource | null | undefined,
  sanityLogoUrl: (logo: { asset?: { _ref: string } } | null | undefined) => string | null,
): string | null {
  if (!partner) return null;
  const fromSanity = partner.logo?.asset?._ref
    ? sanityLogoUrl(partner.logo as { asset?: { _ref: string } })
    : null;
  return fromSanity ?? staticPartnerLogo(partner.slug);
}
