import 'server-only';
import { createClient } from 'next-sanity';
import { projectId, dataset, apiVersion } from './env';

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
    next: { revalidate: 60 },
  });
}
