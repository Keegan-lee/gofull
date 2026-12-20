import { renderOgImage } from '@gofull/blog/og';
import { OG_THEME, loadOgFonts } from '@/lib/brand';

export default async function Card() {
  return renderOgImage(
    OG_THEME,
    {"title":"Disclosures","subtitle":"Affiliate disclosures and financial disclaimers for GoFullCrypto.","label":"Policies"},
    await loadOgFonts(),
  );
}
