import imageUrlBuilder from '@sanity/image-url';
import type { ISanityImage } from '@gofull/blog/types';
import { projectId, dataset } from './env';

const builder = imageUrlBuilder({ projectId, dataset });

export function urlFor(source: { asset: { _ref: string } }) {
  return builder.image(source);
}

/** Reads width and height from a Sanity asset ref: image-<id>-<w>x<h>-<ext>. */
function dimensionsOf(ref: string): { width: number; height: number } | null {
  const match = /-(\d+)x(\d+)-[a-z0-9]+$/i.exec(ref);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
}

/** A sized image URL plus intrinsic dimensions for next/image. */
export function imageFor(image: ISanityImage & { alt?: string }, maxWidth = 1600) {
  const ref = image.asset?._ref;
  if (!ref) return null;
  const dims = dimensionsOf(ref) ?? { width: maxWidth, height: Math.round(maxWidth * 0.5625) };
  const width = Math.min(dims.width, maxWidth);
  const height = Math.round((dims.height / dims.width) * width);
  return {
    src: urlFor(image).width(width).auto('format').url(),
    alt: image.alt ?? '',
    width,
    height,
  };
}

/** Square-ish partner logo URL. */
export function logoFor(logo: { asset?: { _ref: string } } | null | undefined): string | null {
  if (!logo?.asset?._ref) return null;
  return urlFor(logo as { asset: { _ref: string } }).width(88).height(88).fit('max').auto('format').url();
}
