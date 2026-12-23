import type { PortableTextBlock } from '@portabletext/types';

const WORDS_PER_MINUTE = 230;

/** Whole minutes to read a Portable Text body, at least 1. Counts span text only. */
export function readingMinutes(body: PortableTextBlock[] | null | undefined): number {
  let words = 0;
  for (const block of body ?? []) {
    const children = (block as { children?: Array<{ text?: unknown }> }).children;
    if (!Array.isArray(children)) continue;
    for (const child of children) {
      if (typeof child.text === 'string') words += child.text.split(/\s+/).filter(Boolean).length;
    }
  }
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
