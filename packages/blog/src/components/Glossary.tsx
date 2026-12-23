import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  createLinkState,
  glossaryAlphabet,
  glossaryHref,
  glossaryIndexHref,
  groupGlossary,
  sortGlossary,
  splitByGlossary,
  type IGlossaryLinkState,
  type IGlossaryMatcher,
  type IGlossaryTerm,
} from '../lib/glossary';
import { DEFAULT_LOCALE, localePath, type Locale } from '../lib/i18n';
import { UI, type IUiStrings } from '../lib/ui';
import { PostList, type IPostListItem } from './PostList';

/**
 * A term mention inside running text: a dotted underline that links to the
 * definition. On devices that hover, the short definition shows in a card
 * under the word; the same text is the link's accessible description.
 */
export function GlossaryTermLink({ term, children, locale = DEFAULT_LOCALE }: { term: IGlossaryTerm; children: ReactNode; locale?: Locale }) {
  const id = `glossary-tip-${term.slug}`;
  return (
    <Link href={glossaryHref(term.slug, locale)} className="glossary-link" aria-describedby={id} data-track-block="glossary" data-track-id={term.slug}>
      {children}
      <span id={id} role="tooltip" className="glossary-tip">
        <span className="glossary-tip-term">{term.term}</span>
        {term.short}
      </span>
    </Link>
  );
}

/** Plain text with the first mention of each term linked. Share one `state` across a page so each term links once. */
export function GlossaryText({
  text,
  matcher,
  state,
  locale = DEFAULT_LOCALE,
}: {
  text: string;
  matcher: IGlossaryMatcher;
  state: IGlossaryLinkState;
  locale?: Locale;
}) {
  return (
    <>
      {splitByGlossary(text, matcher, state).map((segment, i) => {
        const term = segment.slug ? matcher.terms.get(segment.slug) : undefined;
        return term ? (
          <GlossaryTermLink key={i} term={term} locale={locale}>
            {segment.text}
          </GlossaryTermLink>
        ) : (
          <span key={i}>{segment.text}</span>
        );
      })}
    </>
  );
}

function letterId(letter: string, index: number) {
  if (letter === '#') return 'letter-other';
  return /[A-Z]/.test(letter) ? 'letter-' + letter.toLowerCase() : 'letter-' + (index + 1);
}

interface IGlossaryIndexProps {
  title: string;
  intro: string;
  terms: readonly IGlossaryTerm[];
  locale?: Locale;
  strings?: IUiStrings;
}

/**
 * The A to Z index at /glossary: a sticky letter row, then one ruled group per
 * letter with each term and its short definition. Each row is one link.
 */
export function GlossaryIndex({ title, intro, terms, locale = DEFAULT_LOCALE, strings = UI[locale] }: IGlossaryIndexProps) {
  const groups = groupGlossary(terms, locale);
  const present = new Set(groups.map((g) => g.letter));
  const alphabet = glossaryAlphabet(locale);
  // Long alphabets (Hindi runs through Devanagari and Latin) list only the letters in use.
  const row = alphabet.length > 26 ? groups.map((g) => g.letter) : alphabet;
  const id = (letter: string) => letterId(letter, alphabet.indexOf(letter));

  return (
    <div className="mx-auto max-w-page px-4 pt-16 pb-12 sm:px-6 lg:px-8">
      <header className="max-w-[52rem]">
        <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">{title}</h1>
        <p className="mt-6 max-w-[58ch] font-serif text-xl leading-relaxed text-ink-muted">{intro}</p>
        <p className="mt-4 font-ui text-[15px] text-ink-muted">{strings.termCount(terms.length)}</p>
      </header>

      <nav
        aria-label={strings.jumpToLetter}
        className="sticky top-(--header-height) z-10 -mx-4 mt-10 border-y border-rule bg-paper px-4 py-3 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      >
        <ol className="-mx-1 flex gap-1 overflow-x-auto [scrollbar-width:none] lg:justify-between lg:gap-0">
          {row.map((letter) =>
            present.has(letter) ? (
              <li key={letter} className="shrink-0">
                <a
                  href={'#' + id(letter)}
                  className="grid size-9 place-items-center rounded-chip font-ui text-[15px] font-semibold text-ink transition-colors hover:bg-brand hover:text-on-brand"
                >
                  {letter}
                </a>
              </li>
            ) : (
              <li key={letter} aria-hidden="true" className="grid size-9 shrink-0 place-items-center font-ui text-[15px] text-rule">
                {letter}
              </li>
            ),
          )}
        </ol>
      </nav>

      <div className="mt-6">
        {groups.map((group) => (
          <section
            key={group.letter}
            id={id(group.letter)}
            aria-labelledby={id(group.letter) + '-h'}
            className="grid scroll-mt-[calc(var(--header-height)+5rem)] gap-4 border-t border-ink pt-6 pb-10 lg:grid-cols-12"
          >
            <h2 id={id(group.letter) + '-h'} className="display text-5xl font-extrabold leading-none text-ink lg:col-span-2">
              {group.letter}
            </h2>
            <dl className="lg:col-span-10">
              {group.terms.map((term, i) => (
                <div
                  key={term.slug}
                  className={`card-link group grid gap-1 py-4 transition-colors hover:bg-surface md:grid-cols-[16rem_minmax(0,1fr)] md:gap-8 md:px-3 ${
                    i > 0 ? 'border-t border-rule' : ''
                  }`}
                >
                  <dt className="display text-xl font-bold leading-snug text-ink">
                    <Link href={glossaryHref(term.slug, locale)} data-card-link="" className="group-hover:text-link">
                      {term.term}
                    </Link>
                  </dt>
                  <dd className="max-w-[62ch] font-serif text-[17px] leading-relaxed text-ink-muted">{term.short}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}

interface IGlossaryTermViewProps {
  term: IGlossaryTerm;
  /** All terms, for related links, neighbours and links inside the definition. */
  terms: readonly IGlossaryTerm[];
  matcher: IGlossaryMatcher;
  /** Guides whose body mentions the term. */
  mentions: IPostListItem[];
  glossaryTitle: string;
  siteName: string;
  siteUrl: string;
  locale?: Locale;
  strings?: IUiStrings;
}

/** One term at /glossary/<slug>: the short answer, the full definition, related terms and the guides that use it. */
export function GlossaryTermView({
  term,
  terms,
  matcher,
  mentions,
  glossaryTitle,
  siteName,
  siteUrl,
  locale = DEFAULT_LOCALE,
  strings = UI[locale],
}: IGlossaryTermViewProps) {
  const sorted = sortGlossary(terms, locale);
  const indexHref = glossaryIndexHref(locale);
  const index = sorted.findIndex((t) => t.slug === term.slug);
  const previous = index > 0 ? sorted[index - 1] : null;
  const next = index >= 0 && index < sorted.length - 1 ? sorted[index + 1] : null;
  const related = (term.related ?? []).map((slug) => matcher.terms.get(slug)).filter((t): t is IGlossaryTerm => Boolean(t));
  const state = createLinkState({ exclude: term.slug, max: 8 });
  for (const r of related) state.used.add(r.slug);

  const crumbs = [
    { name: siteName, href: siteUrl.replace(/\/$/, '') + localePath(locale, '/').replace(/^\/$/, '') },
    { name: glossaryTitle, href: indexHref },
  ];

  return (
    <article className="mx-auto max-w-page px-4 pt-8 pb-12 sm:px-6 lg:px-8">
      <nav aria-label={strings.breadcrumb} className="font-ui text-sm text-ink-muted">
        <ol className="flex flex-wrap gap-x-2 gap-y-1">
          {crumbs.map((crumb) => (
            <li key={crumb.href} className="flex gap-2">
              <a href={crumb.href} className="link-quiet">
                {crumb.name}
              </a>
              <span aria-hidden="true">/</span>
            </li>
          ))}
          <li aria-current="page" className="text-ink">
            {term.term}
          </li>
        </ol>
      </nav>

      <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-8">
          <p>
            <Link href={indexHref} className="chip hover:bg-brand hover:text-on-brand">
              {glossaryTitle}
            </Link>
          </p>
          <h1 className="display mt-5 text-[clamp(2.375rem,5vw,4.25rem)] font-extrabold leading-[1] text-ink">{term.term}</h1>
          <p className="mt-6 max-w-[58ch] font-serif text-[1.375rem] leading-relaxed text-ink">{term.short}</p>

          <div className="post-body mt-10 border-t border-rule pt-8">
            {term.body.map((paragraph, i) => (
              <p key={i}>
                <GlossaryText text={paragraph} matcher={matcher} state={state} locale={locale} />
              </p>
            ))}
          </div>
        </div>

        {related.length > 0 && (
          <aside aria-labelledby="related-terms" className="lg:col-span-4 lg:pt-2">
            <div className="rounded-panel bg-surface p-6 shadow-lift">
              <h2 id="related-terms" className="display text-xl font-bold text-ink">
                {strings.relatedTerms}
              </h2>
              <ul className="mt-4">
                {related.map((r, i) => (
                  <li key={r.slug} className={`card-link group py-3 ${i > 0 ? 'border-t border-rule' : ''}`}>
                    <Link href={glossaryHref(r.slug, locale)} data-card-link="" className="font-ui font-semibold text-ink group-hover:text-link">
                      {r.term}
                    </Link>
                    <p className="mt-1 font-serif text-[15px] leading-snug text-ink-muted">{r.short}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>

      {mentions.length > 0 && (
        <section aria-labelledby="term-guides" className="mt-20">
          <h2 id="term-guides" className="display text-4xl font-bold leading-tight text-ink">
            {strings.guidesUsingTerm}
          </h2>
          <PostList className="mt-8" items={mentions.slice(0, 6)} titleAs="h3" locale={locale} emptyText={strings.noGuides} />
        </section>
      )}

      <nav aria-label={strings.moreTerms} className="mt-20 grid gap-4 border-t border-ink pt-6 font-ui sm:grid-cols-3">
        <div>
          {previous && (
            <Link href={glossaryHref(previous.slug, locale)} className="link-quiet">
              <span className="block text-sm text-ink-muted">{strings.previousTerm}</span>
              <span className="display text-lg font-bold text-ink">{previous.term}</span>
            </Link>
          )}
        </div>
        <div className="sm:text-center">
          <Link href={indexHref} className="btn-ghost btn-sm">
            {strings.allTerms}
          </Link>
        </div>
        <div className="sm:text-right">
          {next && (
            <Link href={glossaryHref(next.slug, locale)} className="link-quiet">
              <span className="block text-sm text-ink-muted">{strings.nextTerm}</span>
              <span className="display text-lg font-bold text-ink">{next.term}</span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
