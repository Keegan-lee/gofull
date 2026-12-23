/**
 * Glossary standard for both sites.
 *
 * Each app keeps its terms in `src/lib/glossary.ts` (typed data, reviewed in
 * pull requests). This module turns them into:
 * - the A to Z index at /glossary and a page per term at /glossary/<slug>;
 * - automatic links in guides: the first mention of each term in a post body
 *   links to its definition, which builds the internal-link graph without
 *   editors placing links by hand.
 */
import type { PortableTextBlock } from '@portabletext/types';
import { DEFAULT_LOCALE, LOCALE_INFO, compareText, localePath, type Locale } from './i18n';

export interface IGlossaryTerm {
  /** URL segment: /glossary/<slug>. */
  slug: string;
  /** Display name, sentence case. */
  term: string;
  /** One or two plain sentences. Used for the index, hover cards, meta descriptions and DefinedTerm data. */
  short: string;
  /** The full definition, one string per paragraph. */
  body: string[];
  /**
   * Phrases that count as a mention in guides, matched case-insensitively on
   * word boundaries. When set, these replace the term itself, so a generic name
   * ("Spread") can match only specific phrases ("the spread"). List plurals and
   * common alternative names, never words so generic they would link everywhere.
   */
  matches?: string[];
  /** Slugs of related terms. */
  related?: string[];
}

export const GLOSSARY_PATH = '/glossary';

/** The glossary index in a locale: /glossary, /fr/glossary. */
export function glossaryIndexHref(locale: Locale = DEFAULT_LOCALE): string {
  return localePath(locale, GLOSSARY_PATH);
}

/** A term's page in a locale. Slugs are the same in every language. */
export function glossaryHref(slug: string, locale: Locale = DEFAULT_LOCALE): string {
  return localePath(locale, GLOSSARY_PATH + '/' + slug);
}

/** The words a translation replaces; slug and related terms stay with the English source. */
export interface IGlossaryTranslation {
  term: string;
  short: string;
  body: string[];
  matches?: string[];
}

export type GlossaryTranslations = Record<string, IGlossaryTranslation>;

/**
 * The glossary in another language: each English term with its translated
 * words. A term with no translation is left out, so a page never mixes
 * languages; verify:seo requires every term to be translated.
 */
export function localizeGlossary(terms: readonly IGlossaryTerm[], translations?: GlossaryTranslations): IGlossaryTerm[] {
  if (!translations) return [...terms];
  return terms.flatMap((term) => {
    const t = translations[term.slug];
    return t ? [{ ...term, term: t.term, short: t.short, body: t.body, matches: t.matches }] : [];
  });
}

/** Problems with a translation: missing or extra terms, empty fields. */
export function validateGlossaryTranslation(terms: readonly IGlossaryTerm[], translations: GlossaryTranslations): string[] {
  const problems: string[] = [];
  const slugs = new Set(terms.map((t) => t.slug));
  for (const term of terms) {
    const t = translations[term.slug];
    if (!t) problems.push(`missing translation for ${term.slug}`);
    else if (!t.term.trim() || !t.short.trim() || t.body.length === 0 || t.body.some((p) => !p.trim())) {
      problems.push(`${term.slug} translation needs a term, a short definition and a body`);
    }
  }
  for (const slug of Object.keys(translations)) {
    if (!slugs.has(slug)) problems.push(`translation for unknown term ${slug}`);
  }
  return problems;
}

export interface IGlossaryMatcher {
  terms: Map<string, IGlossaryTerm>;
  /** Phrase (lowercase) to term slug. */
  phrases: Map<string, string>;
  pattern: RegExp | null;
}

/** The phrases that count as a mention of a term. */
export function termPhrases(term: IGlossaryTerm): string[] {
  return term.matches?.length ? term.matches : [term.term];
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Builds one regular expression for every phrase, longest first, so "hardware wallet" wins over "wallet". */
export function createGlossaryMatcher(terms: readonly IGlossaryTerm[]): IGlossaryMatcher {
  const phrases = new Map<string, string>();
  for (const term of terms) {
    for (const phrase of termPhrases(term)) {
      const key = phrase.trim().toLowerCase();
      if (key && !phrases.has(key)) phrases.set(key, term.slug);
    }
  }
  const sorted = [...phrases.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp);
  return {
    terms: new Map(terms.map((t) => [t.slug, t])),
    phrases,
    // Letters, combining marks (Devanagari vowel signs), digits and apostrophes count as word
    // characters, so "sats" does not match inside "satsback" and a Hindi word never matches mid-word.
    pattern: sorted.length ? new RegExp(`(?<![\\p{L}\\p{M}\\p{N}'’])(${sorted.join('|')})(?![\\p{L}\\p{M}\\p{N}])`, 'giu') : null,
  };
}

export type GlossarySegment = { text: string; slug?: undefined } | { text: string; slug: string };

export interface IGlossaryLinkState {
  /** Slugs already linked in this document. */
  used: Set<string>;
  /** Links left before the document is saturated. */
  remaining: number;
  /** A term that never links to itself (on its own page). */
  exclude?: string;
}

export function createLinkState(options: { max?: number; exclude?: string } = {}): IGlossaryLinkState {
  return { used: new Set(), remaining: options.max ?? 12, exclude: options.exclude };
}

/** Splits text into plain and term segments, linking each term once per document. */
export function splitByGlossary(text: string, matcher: IGlossaryMatcher, state: IGlossaryLinkState): GlossarySegment[] {
  if (!matcher.pattern || state.remaining <= 0 || !text) return [{ text }];
  const segments: GlossarySegment[] = [];
  let cursor = 0;
  for (const match of text.matchAll(matcher.pattern)) {
    if (state.remaining <= 0) break;
    const slug = matcher.phrases.get(match[0].toLowerCase());
    if (!slug || state.used.has(slug) || slug === state.exclude) continue;
    const start = match.index ?? 0;
    if (start > cursor) segments.push({ text: text.slice(cursor, start) });
    segments.push({ text: match[0], slug });
    cursor = start + match[0].length;
    state.used.add(slug);
    state.remaining -= 1;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) });
  return segments.length ? segments : [{ text }];
}

interface ISpan {
  _type: 'span';
  _key?: string;
  text: string;
  marks?: string[];
}

interface IMarkDef {
  _key: string;
  _type: string;
  [key: string]: unknown;
}

type TextBlock = PortableTextBlock & { style?: string; children: Array<ISpan | { _type: string }>; markDefs?: IMarkDef[] };

const LINKABLE_STYLES = new Set([undefined, 'normal', 'blockquote']);

/**
 * Adds `glossaryTerm` marks to the first mention of each term in a Portable
 * Text body. Headings and text that already sits inside a link are left alone.
 * Render the mark with `{ _type: 'glossaryTerm', slug }`.
 */
export function linkGlossaryInBody(
  body: PortableTextBlock[] | undefined,
  matcher: IGlossaryMatcher,
  state: IGlossaryLinkState = createLinkState(),
): PortableTextBlock[] {
  if (!body?.length || !matcher.pattern) return body ?? [];
  return body.map((raw, blockIndex) => {
    const block = raw as TextBlock;
    if (block._type !== 'block' || !LINKABLE_STYLES.has(block.style) || !Array.isArray(block.children)) return raw;
    const markDefs = [...(block.markDefs ?? [])];
    const linkKeys = new Set(markDefs.filter((d) => d._type !== 'glossaryTerm').map((d) => d._key));
    let changed = false;
    const children = block.children.flatMap((child, childIndex) => {
      if (child._type !== 'span' || state.remaining <= 0) return [child];
      const span = child as ISpan;
      if ((span.marks ?? []).some((m) => linkKeys.has(m))) return [span];
      const segments = splitByGlossary(span.text, matcher, state);
      if (segments.length === 1 && !segments[0].slug) return [span];
      changed = true;
      return segments.map((segment, i): ISpan => {
        const key = `${span._key ?? `s${blockIndex}-${childIndex}`}-g${i}`;
        if (!segment.slug) return { ...span, _key: key, text: segment.text };
        const markKey = `glossary-${segment.slug}`;
        if (!markDefs.some((d) => d._key === markKey)) markDefs.push({ _key: markKey, _type: 'glossaryTerm', slug: segment.slug });
        return { ...span, _key: key, text: segment.text, marks: [...(span.marks ?? []), markKey] };
      });
    });
    return changed ? ({ ...block, children, markDefs } as PortableTextBlock) : raw;
  });
}

/** True when the text mentions the term under any of its phrases. */
export function mentionsTerm(text: string, term: IGlossaryTerm): boolean {
  const single = createGlossaryMatcher([term]);
  return Boolean(single.pattern && single.pattern.test(text));
}

/** Devanagari vowels and consonants in dictionary order, for the Hindi index. */
export const DEVANAGARI_LETTERS = 'अ आ इ ई उ ऊ ऋ ए ऐ ओ ऑ औ क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह'.split(' ');
export const LATIN_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/** The letters a locale's index runs through, in order. */
export function glossaryAlphabet(locale: Locale = DEFAULT_LOCALE): string[] {
  return locale === 'hi' ? [...DEVANAGARI_LETTERS, ...LATIN_LETTERS] : LATIN_LETTERS;
}

/**
 * Index letter for a term: its first letter with accents removed (É files
 * under E), a Devanagari letter for Hindi, everything else under "#".
 */
export function glossaryLetter(term: string): string {
  const first = term.trim().normalize('NFD').charAt(0).toUpperCase();
  if (/[A-Z]/.test(first)) return first;
  if (DEVANAGARI_LETTERS.includes(first)) return first;
  return '#';
}

export function sortGlossary(terms: readonly IGlossaryTerm[], locale: Locale = DEFAULT_LOCALE): IGlossaryTerm[] {
  return [...terms].sort((a, b) => compareText(locale, a.term, b.term));
}

export function groupGlossary(
  terms: readonly IGlossaryTerm[],
  locale: Locale = DEFAULT_LOCALE,
): Array<{ letter: string; terms: IGlossaryTerm[] }> {
  const groups = new Map<string, IGlossaryTerm[]>();
  for (const term of sortGlossary(terms, locale)) {
    const letter = glossaryLetter(term.term);
    groups.set(letter, [...(groups.get(letter) ?? []), term]);
  }
  const order = glossaryAlphabet(locale);
  const rank = (letter: string) => (letter === '#' ? Number.MAX_SAFE_INTEGER : order.indexOf(letter) === -1 ? order.length : order.indexOf(letter));
  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b, LOCALE_INFO[locale].intl))
    .map(([letter, list]) => ({ letter, terms: list }));
}

/** Problems with a glossary: duplicate slugs, related terms that do not exist, a phrase claimed by two terms. */
export function validateGlossary(terms: readonly IGlossaryTerm[]): string[] {
  const problems: string[] = [];
  const slugs = new Set<string>();
  const owners = new Map<string, string>();
  for (const term of terms) {
    if (slugs.has(term.slug)) problems.push(`duplicate slug ${term.slug}`);
    slugs.add(term.slug);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(term.slug)) problems.push(`slug ${term.slug} is not kebab-case`);
    if (!term.short.trim() || term.body.length === 0) problems.push(`${term.slug} needs a short definition and a body`);
    for (const phrase of termPhrases(term)) {
      const key = phrase.toLowerCase();
      const owner = owners.get(key);
      if (owner && owner !== term.slug) problems.push(`"${phrase}" belongs to both ${owner} and ${term.slug}`);
      owners.set(key, term.slug);
    }
  }
  for (const term of terms) {
    for (const related of term.related ?? []) {
      if (!slugs.has(related)) problems.push(`${term.slug} relates to missing term ${related}`);
    }
  }
  return problems;
}
