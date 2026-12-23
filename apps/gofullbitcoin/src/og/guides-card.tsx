import { renderOgImage } from '@gofull/blog/og';
import { UI } from '@gofull/blog/lib/ui';
import { OG_THEME, loadOgFonts } from '@/lib/brand';
import { siteCopy } from '@/content';
import { ogParams, type IOgProps } from './params';

/** Social card for /blog. */
export default async function Card(props: IOgProps) {
  const { card } = await ogParams(props);
  const copy = siteCopy(card);
  return renderOgImage(
    OG_THEME,
    { title: UI[card].allGuides, subtitle: copy.blogDescription, label: copy.og.guidesLabel },
    await loadOgFonts(),
  );
}
