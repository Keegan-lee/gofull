import { renderOgImage } from '@gofull/blog/og';
import { OG_THEME, loadOgFonts } from '@/lib/brand';

export default async function Card() {
  return renderOgImage(
    OG_THEME,
    {"title":"All guides","subtitle":"Crypto guides from GoFullCrypto: buying and trading, wallets and security, using crypto day to day, and tax records in Canada.","label":"Guides"},
    await loadOgFonts(),
  );
}
