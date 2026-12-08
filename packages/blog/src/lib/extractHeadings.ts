import type { PortableTextBlock } from '@portabletext/types';
import type { IHeading } from '../types';

/**
 * Generates a URL-friendly ID from heading text.
 */
function generateHeadingId(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Extracts text content from a PortableText block's children.
 */
function extractTextFromChildren(children: unknown[]): string {
  if (!children || !Array.isArray(children)) return '';

  return children
    .map((child) => {
      if (typeof child === 'string') return child;
      if (child && typeof child === 'object' && 'text' in child) return (child as { text: string }).text;
      if (child && typeof child === 'object' && 'children' in child) {
        return extractTextFromChildren((child as { children: unknown[] }).children);
      }
      return '';
    })
    .join('')
    .trim();
}

/**
 * Extracts all headings (h2-h4) from PortableText content for the table of contents.
 */
export function extractHeadings(content: PortableTextBlock[] | null | undefined): IHeading[] {
  if (!content || !Array.isArray(content)) return [];

  const headings: IHeading[] = [];
  const idCounts: Record<string, number> = {};

  const claimId = (text: string): string => {
    const baseId = generateHeadingId(text);
    if (idCounts[baseId] !== undefined) {
      idCounts[baseId] = (idCounts[baseId] || 0) + 1;
      return `${baseId}-${idCounts[baseId]}`;
    }
    idCounts[baseId] = 0;
    return baseId;
  };

  for (const block of content) {
    if (
      block._type === 'block' &&
      block.style &&
      ['h2', 'h3', 'h4'].includes(block.style)
    ) {
      const text = extractTextFromChildren((block.children as unknown[]) || []);
      if (text) {
        headings.push({
          id: claimId(text),
          text,
          level: parseInt(block.style.charAt(1)) as 2 | 3 | 4,
        });
      }
    }

    if (block._type === 'faqSection') {
      const text = (((block as unknown) as Record<string, unknown>).title as string || '').trim();
      if (text) headings.push({ id: claimId(text), text, level: 2 });
    }
  }

  return headings;
}
