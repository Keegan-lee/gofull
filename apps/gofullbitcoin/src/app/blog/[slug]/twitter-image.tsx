import { OG_CONTENT_TYPE, OG_SIZE } from '@gofull/blog/og';
import { blogSlugCard } from '@/og/blog-card';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "GoFullBitcoin guide";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return blogSlugCard(slug);
}
