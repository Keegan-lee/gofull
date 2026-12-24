import { DEFAULT_LOCALE, type Locale } from '@gofull/blog/lib/i18n';
import { createGlossaryMatcher, localizeGlossary, type GlossaryTranslations, type IGlossaryMatcher, type IGlossaryTerm } from '@gofull/blog/lib/glossary';
import { siteCopy } from '@/content';
import { GLOSSARY } from '../glossary';
import { fr } from './fr';
import { es } from './es';
import { hi } from './hi';

/** Glossary translations, keyed by term slug. Slugs stay English in every language. */
export const GLOSSARY_TRANSLATIONS: Record<Exclude<Locale, 'en'>, GlossaryTranslations> = { fr, es, hi };

const cache = new Map<Locale, { terms: IGlossaryTerm[]; matcher: IGlossaryMatcher }>();

function build(locale: Locale) {
  let entry = cache.get(locale);
  if (!entry) {
    const terms = locale === DEFAULT_LOCALE ? GLOSSARY : localizeGlossary(GLOSSARY, GLOSSARY_TRANSLATIONS[locale as Exclude<Locale, 'en'>]);
    entry = { terms, matcher: createGlossaryMatcher(terms) };
    cache.set(locale, entry);
  }
  return entry;
}

/** The glossary in a language, with the title and intro for its pages. */
export function glossaryFor(locale: Locale) {
  const copy = siteCopy(locale);
  return { ...build(locale), title: copy.glossaryTitle, intro: copy.glossaryIntro };
}
