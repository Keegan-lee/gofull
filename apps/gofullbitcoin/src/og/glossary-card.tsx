import { renderOgImage } from '@gofull/blog/og';
import { OG_THEME, loadOgFonts } from '@/lib/brand';
import { GLOSSARY, GLOSSARY_INTRO, GLOSSARY_TITLE } from '@/lib/glossary';

/** Social card for /glossary. */
export default async function Card() {
  return renderOgImage(
    OG_THEME,
    { title: GLOSSARY_TITLE, subtitle: GLOSSARY_INTRO, label: GLOSSARY.length + ' terms' },
    await loadOgFonts(),
  );
}

/** Social card for /glossary/[slug]: the term and its short definition. */
export async function glossaryTermCard(slug: string) {
  const term = GLOSSARY.find((t) => t.slug === slug);
  return renderOgImage(
    OG_THEME,
    term ? { title: term.term, subtitle: term.short, label: GLOSSARY_TITLE } : { title: GLOSSARY_TITLE, subtitle: GLOSSARY_INTRO },
    await loadOgFonts(),
  );
}
