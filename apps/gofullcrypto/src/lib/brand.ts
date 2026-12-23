import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { svgDataUri, type IOgFont, type IOgTheme } from '@gofull/blog/og';
import type { IBrandSite } from '@gofull/blog/lib/metadata';
import type { Locale } from '@gofull/blog/lib/i18n';
import { siteCopy } from '@/content';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, PUBLISHER } from './constants';

export const BRAND: IBrandSite = {
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  publisher: PUBLISHER,
};

/** The brand in a language: the description is translated, the name and URL are not. */
export function brandFor(locale: Locale): IBrandSite {
  return { ...BRAND, description: siteCopy(locale).description };
}

/**
 * The language a social card is drawn in. Satori, which draws the cards, does
 * not shape Devanagari, so Hindi pages get the English card.
 */
export function ogLocale(locale: Locale): Locale {
  return locale === 'hi' ? 'en' : locale;
}

export const OG_FONT_FAMILY = 'Familjen Grotesk';

/** GoFullCrypto mark: the Full G, mint fill on a paper ring, drawn for the night ground of the social card. */
export const BRAND_MARK_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256"><path fill="#EFF2EF" d="M209.95 63.97A104 104 0 1 0 232 128L202 128A74 74 0 1 1 186.31 82.44Z"/><path fill="#5FD3B0" d="M128 114H231.05A104 104 0 0 1 231.05 142H128ZM74 128a54 54 0 1 1 108 0a54 54 0 1 1 -108 0Z"/></svg>';

/** The same mark for the large, cropped backdrop: a quiet ring so the title leads. */
export const HERO_MARK_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256"><path fill="#1A2C27" d="M209.95 63.97A104 104 0 1 0 232 128L202 128A74 74 0 1 1 186.31 82.44Z"/><path fill="#5FD3B0" d="M128 114H231.05A104 104 0 0 1 231.05 142H128ZM74 128a54 54 0 1 1 108 0a54 54 0 1 1 -108 0Z"/></svg>';

export const OG_THEME: IOgTheme = {
  siteName: SITE_NAME,
  domain: 'gofullcrypto.com',
  colors: {
    ground: '#0E1B18',
    text: '#EFF2EF',
    muted: '#A7B8B1',
    rule: '#2A3D37',
    accent: '#5FD3B0',
    onAccent: '#0E1B18',
  },
  fontFamily: OG_FONT_FAMILY,
  titleWeight: 700,
  markSrc: svgDataUri(BRAND_MARK_SVG),
  heroMarkSrc: svgDataUri(HERO_MARK_SVG),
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
