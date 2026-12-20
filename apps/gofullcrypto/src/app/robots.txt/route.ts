import { buildRobotsTxt, TEXT_HEADERS } from '@gofull/blog/lib/sitemap';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

/** robots.txt standard: see packages/blog/src/lib/sitemap.ts. */
export function GET() {
  return new Response(buildRobotsTxt({ name: SITE_NAME, url: SITE_URL }), { headers: TEXT_HEADERS });
}
