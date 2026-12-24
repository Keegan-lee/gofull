import { renderOgImage } from '@gofull/blog/og';
import { UI } from '@gofull/blog/lib/ui';
import { OG_THEME, loadOgFonts } from '@/lib/brand';
import { SITE_NAME } from '@/lib/constants';
import { ogParams, type IOgProps } from './params';

/** Social card for /disclosures. */
export default async function Card(props: IOgProps) {
  const ui = UI[(await ogParams(props)).card];
  return renderOgImage(
    OG_THEME,
    { title: ui.disclosuresTitle, subtitle: ui.disclosuresDescription(SITE_NAME), label: ui.policies },
    await loadOgFonts(),
  );
}
