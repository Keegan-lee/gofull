import { OG_CONTENT_TYPE, OG_SIZE } from '@gofull/blog/og';
import type { IOgProps } from '@/og/params';
import { glossaryTermCard } from '@/og/glossary-card';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'GoFullBitcoin glossary term';

export default async function Image(props: IOgProps) {
  return glossaryTermCard(props);
}
