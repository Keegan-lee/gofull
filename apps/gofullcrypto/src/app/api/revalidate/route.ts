import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';
import { parseBody } from 'next-sanity/webhook';
import { SANITY_CACHE_TAG } from '@/lib/sanity/client';

/**
 * Called by a Sanity webhook (Sanity Manage > API > Webhooks) whenever a document
 * is created, updated or deleted. It expires every cached Sanity fetch, so pages,
 * feeds, llms.txt and the sitemap show the change on their next request.
 *
 * The webhook signs its body with SANITY_REVALIDATE_SECRET; unsigned or
 * wrongly signed requests are refused.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ message: 'SANITY_REVALIDATE_SECRET is not set' }, { status: 500 });
  }

  try {
    // Waits briefly so the Sanity CDN has the change before pages refetch.
    const { isValidSignature, body } = await parseBody<{ _type?: string; _id?: string }>(req, secret, true);
    if (!isValidSignature) {
      return Response.json({ message: 'Invalid signature' }, { status: 401 });
    }

    // expire: 0 means the next request refetches instead of being served stale.
    revalidateTag(SANITY_CACHE_TAG, { expire: 0 });
    return Response.json({ revalidated: true, type: body?._type ?? null, id: body?._id ?? null, now: Date.now() });
  } catch (error) {
    console.error('Sanity revalidate webhook failed', error);
    return Response.json({ message: 'Could not read the webhook body' }, { status: 400 });
  }
}
