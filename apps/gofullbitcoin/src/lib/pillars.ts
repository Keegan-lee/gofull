import type { IPartnerGroup } from '@gofull/blog/components';
import { DEFAULT_LOCALE, type Locale } from '@gofull/blog/lib/i18n';
import { siteCopy } from '@/content';
import type { StageKey } from '@/content/types';

/**
 * GoFullBitcoin's information architecture: the path from first buy to fully
 * in. Sanity category slugs live here; the words for each language live in
 * src/content. A stage with no matching category shows its description only.
 */
export interface IPathStage {
  key: StageKey;
  number: number;
  name: string;
  focus: string;
  description: string;
  categorySlugs: readonly string[];
}

const STAGE_SLUGS: ReadonlyArray<readonly [StageKey, readonly string[]]> = [
  ['start', ['start']],
  ['stack', ['stack']],
  ['hold-your-keys', ['hold-your-keys', 'wallets']],
  ['live-on-it', ['live-on-it']],
  ['keep-records', ['keep-records']],
];

export function pathStages(locale: Locale = DEFAULT_LOCALE): IPathStage[] {
  const copy = siteCopy(locale);
  return STAGE_SLUGS.map(([key, categorySlugs], i) => ({ key, number: i + 1, ...copy.stages[key], categorySlugs }));
}

/** Partner groups for the stack, keyed by the partner `kind` field. */
export function stackGroups(locale: Locale = DEFAULT_LOCALE): IPartnerGroup[] {
  const groups = siteCopy(locale).stackGroups;
  return (['exchange', 'hardware-wallet', 'tax-software', 'fiat'] as const).map((kind) => ({ kind, ...groups[kind] }));
}

export const PATH_STAGES = pathStages();
export const STACK_GROUPS = stackGroups();

export const WALLETS_CATEGORY_SLUGS = ['wallets'] as const;
export const COMPARISONS_CATEGORY_SLUGS = ['comparisons'] as const;

export const RISK_LINE = siteCopy(DEFAULT_LOCALE).riskLine;
export const CUSTODY_RISK_LINE = siteCopy(DEFAULT_LOCALE).custodyRiskLine;

/** The path stage a category belongs to, if any. */
export function stageForCategory(slug: string | null | undefined, locale: Locale = DEFAULT_LOCALE): IPathStage | undefined {
  if (!slug) return undefined;
  return pathStages(locale).find((stage) => stage.categorySlugs.includes(slug));
}
