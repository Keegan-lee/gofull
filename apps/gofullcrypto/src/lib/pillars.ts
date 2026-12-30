import type { IPartnerGroup } from '@gofull/blog/components';
import { DEFAULT_LOCALE, type Locale } from '@gofull/blog/lib/i18n';
import { siteCopy } from '@/content';

/**
 * GoFullCrypto's information architecture: the jobs in a crypto life, the
 * first steps, and the stack of tools. Sanity category slugs live here; the
 * words for each language live in src/content. An area with no matching
 * category shows its line only.
 */
type AreaKey = 'buy-and-trade' | 'hold-and-secure' | 'use-it' | 'track-and-report';
type StepKey = 'open-an-account' | 'secure-a-wallet' | 'keep-records';

export interface ILifeArea {
  key: AreaKey;
  name: string;
  description: string;
  categorySlugs: readonly string[];
}

export interface IStartStep {
  key: StepKey;
  name: string;
  description: string;
  categorySlugs: readonly string[];
}

const AREA_SLUGS: ReadonlyArray<readonly [AreaKey, readonly string[]]> = [
  ['buy-and-trade', ['buy-and-trade']],
  ['hold-and-secure', ['hold-and-secure', 'wallets']],
  ['use-it', ['use-it']],
  ['track-and-report', ['track-and-report']],
];

/** "Where to start": a real sequence, so it is numbered on the page. */
const STEP_SLUGS: ReadonlyArray<readonly [StepKey, readonly string[]]> = [
  ['open-an-account', ['start-here', 'buy-and-trade']],
  ['secure-a-wallet', ['start-here', 'hold-and-secure', 'wallets']],
  ['keep-records', ['start-here', 'track-and-report']],
];

export function lifeAreas(locale: Locale = DEFAULT_LOCALE): ILifeArea[] {
  const copy = siteCopy(locale);
  return AREA_SLUGS.map(([key, categorySlugs]) => ({ key, ...copy.areas[key], categorySlugs }));
}

export function startSteps(locale: Locale = DEFAULT_LOCALE): IStartStep[] {
  const copy = siteCopy(locale);
  return STEP_SLUGS.map(([key, categorySlugs]) => ({ key, ...copy.steps[key], categorySlugs }));
}

/** Partner groups for the stack, keyed by the partner `kind` field. */
export function stackGroups(locale: Locale = DEFAULT_LOCALE): IPartnerGroup[] {
  const labels = siteCopy(locale).stackGroups;
  return (['exchange', 'hardware-wallet', 'tax-software', 'fiat'] as const).map((kind) => ({ kind, label: labels[kind] }));
}

export const LIFE_AREAS = lifeAreas();
export const START_STEPS = startSteps();
export const STACK_GROUPS = stackGroups();

export const START_HERE_CATEGORY_SLUGS = ['start-here'] as const;
export const WALLETS_CATEGORY_SLUGS = ['wallets'] as const;
export const COMPARISONS_CATEGORY_SLUGS = ['comparisons'] as const;

export const RISK_LINE = siteCopy(DEFAULT_LOCALE).riskLine;
export const CUSTODY_RISK_LINE = siteCopy(DEFAULT_LOCALE).custodyRiskLine;

/** The life area a category belongs to, if any. */
export function areaForCategory(slug: string | null | undefined, locale: Locale = DEFAULT_LOCALE): ILifeArea | undefined {
  if (!slug) return undefined;
  return lifeAreas(locale).find((area) => area.categorySlugs.includes(slug));
}
