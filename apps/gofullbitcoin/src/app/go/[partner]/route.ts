import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { sanityFetch } from '@/lib/sanity/client';
import { partnerBySlugQuery } from '@gofull/blog/lib/queries';
import { resolveCountryCode } from '@gofull/blog/lib/resolveCountry';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ partner: string }> },
) {
  const { partner: slug } = await params;

  const partner = await sanityFetch<{
    name: string;
    slug: string;
    affiliateUrl?: string;
    bitcoinOnly?: boolean;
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
