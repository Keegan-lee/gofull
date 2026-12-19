import type { ISanityImage } from '../types';

/** A per-country override as returned by the partner GROQ queries. */
export interface ICountryOverride {
  /** Missing counts as enabled (the schema default is true). */
  enabled?: boolean | null;
  affiliateUrl?: string | null;
  note?: string | null;
  countryCode?: string | null;
  countryName?: string | null;
}

/** Partner as returned by allPartnersQuery (countries are dereferenced objects). */
export interface IStackPartner {
  _id: string;
  name: string;
  slug: string;
  kind?: string | null;
  affiliateUrl?: string | null;
  bitcoinOnly?: boolean | null;
  globalAvailable?: boolean | null;
  disclosureText?: string | null;
  countries?: Array<{ code?: string | null; name?: string | null } | null> | null;
  countryOverrides?: Array<ICountryOverride | null> | null;
  logo?: (ISanityImage & { alt?: string }) | null;
}

export interface IPartnerFilter {
  countryCode: string;
  /** GoFullBitcoin passes true: only partners marked bitcoinOnly are shown. */
  bitcoinOnly?: boolean;
  /** Market used to fill the stack for visitors from countries with no partners yet. */
  defaultMarket?: string;
}

/** Default market for fallback recommendations. */
export const DEFAULT_MARKET = 'CA';

/** How a partner URL was chosen for the visitor. */
export type GoMatchType = 'country-override' | 'country' | 'global' | 'fallback';

/** Where the partners shown in a stack come from. */
export type StackScope = 'country' | 'global' | 'fallback';

export interface IGoResolution {
  url: string;
  matchType: GoMatchType;
  /** Visitor country the decision was made for (uppercase ISO 3166-1 alpha-2). */
  country: string;
}

export interface IStackSelection<T extends IStackPartner> {
  partners: T[];
  scope: StackScope;
  visitorCountry: string;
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

type ICountryAwarePartner = Pick<IStackPartner, 'countries' | 'countryOverrides' | 'globalAvailable' | 'affiliateUrl'>;

function normalizeCountry(code: string | null | undefined): string {
  return (code ?? '').trim().toUpperCase();
}

/** The partner's override entry for this country, if any. */
export function countryOverrideFor(
  partner: Pick<IStackPartner, 'countryOverrides'>,
  countryCode: string,
): ICountryOverride | undefined {
  const country = normalizeCountry(countryCode);
  if (!country) return undefined;
  return (partner.countryOverrides ?? []).find(
    (o): o is ICountryOverride => !!o && normalizeCountry(o.countryCode) === country,
  );
}

/** True when an override for the visitor's country switches the partner off there. */
export function isDisabledInCountry(
  partner: Pick<IStackPartner, 'countryOverrides'>,
  countryCode: string,
): boolean {
  return countryOverrideFor(partner, countryCode)?.enabled === false;
}

/** True when the partner lists the visitor's country. */
export function partnerServesCountry(
  partner: Pick<IStackPartner, 'countries'>,
  countryCode: string,
): boolean {
  const country = normalizeCountry(countryCode);
  return (partner.countries ?? []).some((c) => normalizeCountry(c?.code) === country);
}

/** True when the partner is set up for this country: listed in it, or with an enabled override for it. */
export function partnerMatchesCountry(partner: ICountryAwarePartner, countryCode: string): boolean {
  const override = countryOverrideFor(partner, countryCode);
  if (override?.enabled === false) return false;
  return partnerServesCountry(partner, countryCode) || override !== undefined;
}

/**
 * The affiliate URL to use for this visitor: an enabled country override's
 * usable URL first, otherwise the default affiliateUrl when usable.
 * Returns null when no usable URL exists.
 */
export function affiliateUrlForCountry(
  partner: ICountryAwarePartner,
  countryCode: string,
): { url: string; fromOverride: boolean } | null {
  const override = countryOverrideFor(partner, countryCode);
  if (override) {
    if (override.enabled === false) return null;
    if (isUsableAffiliateUrl(override.affiliateUrl)) {
      return { url: override.affiliateUrl.trim(), fromOverride: true };
    }
  }
  if (isUsableAffiliateUrl(partner.affiliateUrl)) {
    return { url: partner.affiliateUrl.trim(), fromOverride: false };
  }
  return null;
}

export interface IGoPartner {
  affiliateUrl?: string | null;
  bitcoinOnly?: boolean | null;
  globalAvailable?: boolean | null;
  countries?: Array<{ code?: string | null; name?: string | null } | null> | null;
  countryOverrides?: Array<ICountryOverride | null> | null;
}

/**
 * Decides where /go/[partner] sends the visitor. Returns the URL and how it
 * was matched, or null when the redirect must 404.
 *
 * 404 only when: the partner is missing, it is not bitcoinOnly on
 * GoFullBitcoin, it is switched off for the visitor's country by an override,
 * or it has no usable https URL.
 *
 * Otherwise it redirects. matchType says why:
 * - country-override: the visitor's country has its own affiliate URL
 * - country: the partner lists the visitor's country
 * - global: the partner serves visitors globally
 * - fallback: the visitor's country is not mapped yet, so the default link is used
 */
export function resolveGoRedirect(
  partner: IGoPartner | null | undefined,
  options: { countryCode: string; bitcoinOnly?: boolean },
): IGoResolution | null {
  if (!partner) return null;
  if (options.bitcoinOnly && partner.bitcoinOnly !== true) return null;

  const country = normalizeCountry(options.countryCode);
  if (isDisabledInCountry(partner, country)) return null;

  const chosen = affiliateUrlForCountry(partner, country);
  if (!chosen) return null;

  let matchType: GoMatchType;
  if (chosen.fromOverride) matchType = 'country-override';
  else if (partnerMatchesCountry(partner, country)) matchType = 'country';
  else if (partner.globalAvailable === true) matchType = 'global';
  else matchType = 'fallback';

  return { url: chosen.url, matchType, country };
}

/**
 * Picks the partners for a stack and says where they came from.
 *
 * 1. Candidates: usable URL for this visitor (override or default), allowed on
 *    this site (bitcoinOnly when required), and not switched off for the
 *    visitor's country.
 * 2. If any candidate is set up for the visitor's country, show those plus
 *    global partners (scope "country").
 * 3. Otherwise (a country not mapped yet) show global partners plus the
 *    default-market partners, so the shelf is not empty (scope "fallback",
 *    or "global" when only global partners are shown).
 */
export function selectStackPartners<T extends IStackPartner>(
  partners: T[],
  filter: IPartnerFilter,
): IStackSelection<T> {
  const visitorCountry = normalizeCountry(filter.countryCode);
  const defaultMarket = normalizeCountry(filter.defaultMarket ?? DEFAULT_MARKET);

  const candidates = partners.filter((partner) => {
    if (filter.bitcoinOnly && partner.bitcoinOnly !== true) return false;
    if (isDisabledInCountry(partner, visitorCountry)) return false;
    return affiliateUrlForCountry(partner, visitorCountry) !== null;
  });

  const countryMatches = candidates.filter((p) => partnerMatchesCountry(p, visitorCountry));
  const globals = candidates.filter((p) => p.globalAvailable === true);

  if (countryMatches.length > 0) {
    return {
      partners: candidates.filter((p) => countryMatches.includes(p) || globals.includes(p)),
      scope: 'country',
      visitorCountry,
    };
  }

  const marketPartners =
    visitorCountry === defaultMarket ? [] : candidates.filter((p) => partnerMatchesCountry(p, defaultMarket));
  const shown = candidates.filter((p) => globals.includes(p) || marketPartners.includes(p));

  return {
    partners: shown,
    scope: shown.length > 0 && shown.every((p) => p.globalAvailable === true) ? 'global' : 'fallback',
    visitorCountry,
  };
}

/**
 * Partners that can appear in a stack. See selectStackPartners for the rules.
 */
export function filterStackPartners<T extends IStackPartner>(partners: T[], filter: IPartnerFilter): T[] {
  return selectStackPartners(partners, filter).partners;
}
