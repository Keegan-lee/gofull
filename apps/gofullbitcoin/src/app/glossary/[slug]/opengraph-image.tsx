import { OG_CONTENT_TYPE, OG_SIZE } from '@gofull/blog/og';
import { glossaryTermCard } from '@/og/glossary-card';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'GoFullBitcoin glossary term';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return glossaryTermCard(slug);
}
