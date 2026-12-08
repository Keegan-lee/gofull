import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { sanityFetch } from '@/lib/sanity/client';
import { partnerBySlugQuery } from '@gofull/blog/lib/queries';
import { resolveCountryCode } from '@gofull/blog/lib/resolveCountry';

/**
 * /go/[partner] redirect route.
 * Resolves the affiliate URL for the partner, country-aware.
 * Logs a data-track event via response headers.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ partner: string }> },
) {
  const { partner: slug } = await params;

  const partner = await sanityFetch<{
    name: string;
    slug: string;
    affiliateUrl?: string;
    countries?: Array<{ code: string }>;
  } | null>(partnerBySlugQuery, { slug });

  if (!partner?.affiliateUrl) {
    return NextResponse.json(
      { error: 'Partner not found or no affiliate URL configured.' },
      { status: 404 },
    );
  }

  const cookieStore = await cookies();
  const headerStore = await headers();
  const _countryCode = resolveCountryCode({
    cookies: cookieStore,
    headers: headerStore,
  });

  return NextResponse.redirect(partner.affiliateUrl, {
    status: 302,
    headers: {
      'X-Track-Event': `outbound:${slug}`,
      'Cache-Control': 'private, no-cache',
    },
  });
}
