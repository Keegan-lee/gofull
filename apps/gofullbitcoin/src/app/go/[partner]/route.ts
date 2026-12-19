import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { sanityFetch } from '@/lib/sanity/client';
import { partnerBySlugQuery } from '@gofull/blog/lib/queries';
import { resolveCountryCode } from '@gofull/blog/lib/resolveCountry';
import { resolveGoRedirect, type IGoPartner } from '@gofull/blog/lib/partners';

/**
 * /go/[partner] redirect route.
 * 302 to the partner's affiliate URL when the partner is eligible for this
 * site and the visitor's country; otherwise 404.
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
  >(partnerBySlugQuery, { slug }).catch(() => null);

  // Same country resolution as the home page stack: post country and URL
  // prefix do not apply here, then gf_country cookie, x-vercel-ip-country, CA.
  const countryCode = resolveCountryCode({
    cookies: await cookies(),
    headers: await headers(),
  });

  const target = resolveGoRedirect(partner, { countryCode, bitcoinOnly: true });
  if (!target) return notFound();

  return NextResponse.redirect(target, {
    status: 302,
    headers: {
      'X-Track-Event': `outbound:${slug}`,
      'Cache-Control': 'private, no-cache',
    },
  });
}
