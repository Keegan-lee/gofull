import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@gofull/blog/og';
import type { Locale } from '@gofull/blog/lib/i18n';
import { OG_THEME, loadOgFonts } from '@/lib/brand';
import { SITE_DESCRIPTION } from '@/lib/constants';
import { siteCopy } from '@/content';
import { ogParams, type IOgProps } from './params';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = OG_THEME.siteName + ': ' + SITE_DESCRIPTION;

/** Default social card for the home page and any page without its own image. */
export async function defaultCard(locale: Locale) {
  const copy = siteCopy(locale);
  return renderOgImage(
    OG_THEME,
    { title: copy.heroTitle, subtitle: copy.description, label: copy.og.defaultLabel },
    await loadOgFonts(),
  );
}

export default async function Image(props: IOgProps) {
  return defaultCard((await ogParams(props)).card);
}
