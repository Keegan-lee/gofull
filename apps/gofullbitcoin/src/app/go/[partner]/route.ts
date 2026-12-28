import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { sanityFetch } from '@/lib/sanity/client';
import { partnerBySlugQuery } from '@gofull/blog/lib/queries';
import { resolveCountryCode } from '@gofull/blog/lib/resolveCountry';
import { resolveGoRedirect, type IGoPartner } from '@gofull/blog/lib/partners';

// partnerBySlugQuery reads $locale for translated disclosure text. The redirect
// only needs the affiliate URL, so English is enough; omitting it makes Sanity
// reject the query and every /go link 404s.
const DEFAULT_GO_LOCALE = 'en';

/**
 * /go/[partner] redirect route.
 * 302 to the partner's affiliate URL for the visitor's country: a country
 * override URL when one exists, otherwise the default URL. Visitors from
 * countries that are not mapped yet still redirect (matchType "fallback").
 * 404 when the partner is missing, has no usable https URL, is switched off
 * for the visitor's country, or (on GoFullBitcoin) is not bitcoinOnly.
 *
 * X-Track-Event: outbound:<slug>;match=<matchType>;country=<CC>
 * GoFullBitcoin only redirects to partners marked bitcoinOnly.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ partner: string }> },
) {
  const { partner: slug } = await params;

  const notFound = () =>
    NextResponse.json(
      { error: 'Partner not found or not available.' },
      { status: 404, headers: { 'Cache-Control': 'private, no-cache' } },
    );

  const partner = await sanityFetch<
    (IGoPartner & { name: string; slug: string }) | null
  >(partnerBySlugQuery, { slug, locale: DEFAULT_GO_LOCALE }).catch(() => null);

  // Same country resolution as the home page stack: post country and URL
  // prefix do not apply here, then gf_country cookie, x-vercel-ip-country, CA.
  const countryCode = resolveCountryCode({
    cookies: await cookies(),
    headers: await headers(),
  });

  const resolved = resolveGoRedirect(partner, { countryCode, bitcoinOnly: true });
  if (!resolved) return notFound();

  return NextResponse.redirect(resolved.url, {
    status: 302,
    headers: {
      'X-Track-Event': `outbound:${slug};match=${resolved.matchType};country=${resolved.country}`,
      'Cache-Control': 'private, no-cache',
    },
  });
}
