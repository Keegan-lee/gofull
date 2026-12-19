import type { ISanityImage } from '../types';

/** Partner as returned by allPartnersQuery (countries are dereferenced objects). */
export interface IStackPartner {
  _id: string;
  name: string;
  slug: string;
  kind?: string | null;
  affiliateUrl?: string | null;
  bitcoinOnly?: boolean | null;
  disclosureText?: string | null;
  countries?: Array<{ code?: string | null } | null> | null;
  logo?: (ISanityImage & { alt?: string }) | null;
}

export interface IPartnerFilter {
  countryCode: string;
  /** GoFullBitcoin passes true: only partners marked bitcoinOnly are shown. */
  bitcoinOnly?: boolean;
}

/**
 * True when a partner has a usable affiliate URL: a non-blank absolute
 * https:// URL that is not an unresolved TODO_PLACEHOLDER.
 */
export function isUsableAffiliateUrl(url: string | null | undefined): url is string {
  const value = url?.trim();
  if (!value) return false;
  if (value.toUpperCase().includes('TODO_PLACEHOLDER')) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

/**
 * True when the partner lists the visitor's country. Same rule as the stack:
 * a partner with no countries listed serves no country.
 */
export function partnerServesCountry(
  partner: Pick<IStackPartner, 'countries'>,
  countryCode: string,
): boolean {
  const country = countryCode.toUpperCase();
  return (partner.countries ?? []).some((c) => c?.code?.toUpperCase() === country);
}

/**
 * Partners that can appear in a stack: they have a usable affiliate URL, they
 * serve the visitor's country, and (on GoFullBitcoin) they are Bitcoin-only.
 */
export function filterStackPartners<T extends IStackPartner>(partners: T[], filter: IPartnerFilter): T[] {
  return partners.filter((partner) => {
    if (!isUsableAffiliateUrl(partner.affiliateUrl)) return false;
    if (filter.bitcoinOnly && partner.bitcoinOnly !== true) return false;
    return partnerServesCountry(partner, filter.countryCode);
  });
}

export interface IGoPartner {
  affiliateUrl?: string | null;
  bitcoinOnly?: boolean | null;
  countries?: Array<{ code?: string | null } | null> | null;
}

/**
 * Decides whether /go/[partner] may redirect. Returns the affiliate URL, or
 * null when the redirect must 404. Mirrors filterStackPartners so a partner
 * that is not shown in the stack cannot be reached through /go either.
 */
export function resolveGoRedirect(
  partner: IGoPartner | null | undefined,
  options: { countryCode: string; bitcoinOnly?: boolean },
): string | null {
  if (!partner) return null;
  if (!isUsableAffiliateUrl(partner.affiliateUrl)) return null;
  if (options.bitcoinOnly && partner.bitcoinOnly !== true) return null;
  if (!partnerServesCountry(partner, options.countryCode)) return null;
  return partner.affiliateUrl.trim();
}
