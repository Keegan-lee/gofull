import { defaultCard } from '@/og/default-card';

/** The English default card at a stable URL, for metadata that needs a fixed image. */
export async function GET() {
  return defaultCard('en');
}

export const dynamic = 'force-static';
