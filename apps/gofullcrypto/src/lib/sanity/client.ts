import 'server-only';
import { createClient } from 'next-sanity';
import { projectId, dataset, apiVersion } from './env';

/** Cache tag on every Sanity fetch, expired by the publish webhook. */
export const SANITY_CACHE_TAG = 'sanity';

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  token: process.env.SANITY_API_READ_TOKEN || undefined,
});

/** Fetches from Sanity with caching. Use for all public queries. */
export async function sanityFetch<T>(query: string, params?: Record<string, unknown>): Promise<T> {
  return sanityClient.fetch<T>(query, params ?? {}, {
    // Sanity's publish webhook expires this tag through /api/revalidate. The hourly
    // revalidate only catches anything a missed webhook left behind.
    next: { revalidate: 3600, tags: [SANITY_CACHE_TAG] },
  });
}
