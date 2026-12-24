import { renderOgImage } from '@gofull/blog/og';
import { UI } from '@gofull/blog/lib/ui';
import { OG_THEME, loadOgFonts } from '@/lib/brand';
import { glossaryFor } from '@/lib/glossary-i18n';
import { ogParams, type IOgProps } from './params';

/** Social card for /glossary. */
export default async function Card(props: IOgProps) {
  const { card } = await ogParams(props);
  const glossary = glossaryFor(card);
  return renderOgImage(
    OG_THEME,
    { title: glossary.title, subtitle: glossary.intro, label: UI[card].termCount(glossary.terms.length).replace(/[.।]$/, '') },
    await loadOgFonts(),
  );
}

/** Social card for /glossary/[slug]: the term and its short definition. */
export async function glossaryTermCard(props: IOgProps) {
  const { card, slug } = await ogParams(props);
  const glossary = glossaryFor(card);
  const term = glossary.matcher.terms.get(slug);
  return renderOgImage(
    OG_THEME,
    term ? { title: term.term, subtitle: term.short, label: glossary.title } : { title: glossary.title, subtitle: glossary.intro },
    await loadOgFonts(),
  );
}
