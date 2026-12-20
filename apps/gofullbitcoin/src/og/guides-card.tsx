import { renderOgImage } from '@gofull/blog/og';
import { OG_THEME, loadOgFonts } from '@/lib/brand';

export default async function Card() {
  return renderOgImage(
    OG_THEME,
    {"title":"All guides","subtitle":"Bitcoin guides from GoFullBitcoin: buying and stacking, self-custody and wallets, getting paid and spending, and tax records in Canada.","label":"Guides"},
    await loadOgFonts(),
  );
}
