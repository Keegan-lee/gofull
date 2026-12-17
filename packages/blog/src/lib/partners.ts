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
 * Partners that can appear in a stack: they have an affiliate URL, they serve
 * the visitor's country, and (on GoFullBitcoin) they are Bitcoin-only.
 */
export function filterStackPartners<T extends IStackPartner>(partners: T[], filter: IPartnerFilter): T[] {
  const country = filter.countryCode.toUpperCase();
  return partners.filter((partner) => {
    if (!partner.affiliateUrl?.trim()) return false;
    if (filter.bitcoinOnly && partner.bitcoinOnly !== true) return false;
    return (partner.countries ?? []).some((c) => c?.code?.toUpperCase() === country);
  });
}
