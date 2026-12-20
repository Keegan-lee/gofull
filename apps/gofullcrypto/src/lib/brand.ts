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

export const OG_FONT_FAMILY = 'Familjen Grotesk';

/** GoFullCrypto mark: a geometric G in surface white on an indigo tile. */
export const BRAND_MARK_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="12" fill="#3B2FD6"/><path fill="#FBFCFD" fill-rule="evenodd" d="M25 12h27v10H25a4 4 0 0 0-4 4v12a4 4 0 0 0 4 4h17a4 4 0 0 0 4-4v-2h-9v-9h15v11A14 14 0 0 1 38 52H25A14 14 0 0 1 11 38V26A14 14 0 0 1 25 12z"/></svg>';

export const OG_THEME: IOgTheme = {
  siteName: SITE_NAME,
  wordmark: { accent: 'Full', rest: 'Crypto' },
  domain: 'gofullcrypto.com',
  colors: {
    paper: '#F3F5F8',
    ink: '#141A2E',
    muted: '#4B546B',
    rule: '#D6DBE4',
    accent: '#3B2FD6',
    bar: '#3B2FD6',
  },
  fontFamily: OG_FONT_FAMILY,
  titleWeight: 700,
  markSrc: svgDataUri(BRAND_MARK_SVG),
};

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

export async function loadOgFonts(): Promise<IOgFont[]> {
  const dir = join(process.cwd(), 'src/og/fonts');
  const [semibold, bold] = await Promise.all([
    readFile(join(dir, 'FamiljenGrotesk-SemiBold.ttf')),
    readFile(join(dir, 'FamiljenGrotesk-Bold.ttf')),
  ]);
  return [
    { name: OG_FONT_FAMILY, data: toArrayBuffer(semibold), weight: 600, style: 'normal' },
    { name: OG_FONT_FAMILY, data: toArrayBuffer(bold), weight: 700, style: 'normal' },
  ];
}
