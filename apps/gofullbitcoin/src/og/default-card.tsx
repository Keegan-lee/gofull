import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@gofull/blog/og';
import { OG_THEME, loadOgFonts } from '@/lib/brand';
import { SITE_DESCRIPTION } from '@/lib/constants';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = OG_THEME.siteName + ': ' + SITE_DESCRIPTION;

/** Default social card for the home page and any page without its own image. */
export default async function DefaultCard() {
  return renderOgImage(
    OG_THEME,
    {
      title: "What would your life look like if you went all in on bitcoin?",
      subtitle: SITE_DESCRIPTION,
      label: "Guides for living on a bitcoin standard",
    },
    await loadOgFonts(),
  );
}
