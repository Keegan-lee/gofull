import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { svgDataUri, type IOgFont, type IOgTheme } from '@gofull/blog/og';
import type { IBrandSite } from '@gofull/blog/lib/metadata';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, PUBLISHER } from './constants';

export const BRAND: IBrandSite = {
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  publisher: PUBLISHER,
};

export const OG_FONT_FAMILY = 'Bricolage Grotesque';

/** GoFullBitcoin mark: a block-cut B with the two Bitcoin strokes, orange on ink. */
export const BRAND_MARK_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="12" fill="#1F1B17"/><rect x="26" y="7" width="4" height="9" fill="#F7931A"/><rect x="34" y="7" width="4" height="9" fill="#F7931A"/><path fill="#F7931A" fill-rule="evenodd" d="M16 13h23a10.5 10.5 0 0 1 5.5 19.5A10.5 10.5 0 0 1 41 51H16V13zm10 8v8h12a4 4 0 0 0 0-8H26zm0 16v6h14a3 3 0 0 0 0-6H26z"/><rect x="26" y="48" width="4" height="9" fill="#F7931A"/><rect x="34" y="48" width="4" height="9" fill="#F7931A"/></svg>';

export const OG_THEME: IOgTheme = {
  siteName: SITE_NAME,
  wordmark: { accent: 'Full', rest: 'Bitcoin' },
  domain: 'gofullbitcoin.com',
  colors: {
    paper: '#F7F3EC',
    ink: '#1F1B17',
    muted: '#5B534B',
    rule: '#DDD5C8',
    accent: '#8A4700',
    bar: '#F7931A',
  },
  fontFamily: OG_FONT_FAMILY,
  titleWeight: 800,
  markSrc: svgDataUri(BRAND_MARK_SVG),
};

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

export async function loadOgFonts(): Promise<IOgFont[]> {
  const dir = join(process.cwd(), 'src/og/fonts');
  const [bold, extrabold] = await Promise.all([
    readFile(join(dir, 'BricolageGrotesque-Bold.ttf')),
    readFile(join(dir, 'BricolageGrotesque-ExtraBold.ttf')),
  ]);
  return [
    { name: OG_FONT_FAMILY, data: toArrayBuffer(bold), weight: 700, style: 'normal' },
    { name: OG_FONT_FAMILY, data: toArrayBuffer(extrabold), weight: 800, style: 'normal' },
  ];
}
