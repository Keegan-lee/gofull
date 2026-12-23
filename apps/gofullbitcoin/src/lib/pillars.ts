import type { IPartnerGroup } from '@gofull/blog/components';

/**
 * GoFullBitcoin's information architecture: the path from first buy to fully
 * in. Labels and Sanity category slugs live here so they can be remapped once
 * keyword data exists. None of these slugs exist in Sanity yet; a stage with
 * no matching category shows its description only.
 */
export interface IPathStage {
  key: string;
  number: number;
  name: string;
  focus: string;
  description: string;
  categorySlugs: readonly string[];
}

export const PATH_STAGES: readonly IPathStage[] = [
  {
    key: 'start',
    number: 1,
    name: 'Start',
    focus: 'Your first buy',
    description: 'Choosing where to buy bitcoin in Canada and making your first purchase.',
    categorySlugs: ['start'],
  },
  {
    key: 'stack',
    number: 2,
    name: 'Stack',
    focus: 'Buying regularly',
    description: 'Setting up recurring buys so you add bitcoin on a schedule you choose.',
    categorySlugs: ['stack'],
  },
  {
    key: 'hold-your-keys',
    number: 3,
    name: 'Hold your keys',
    focus: 'Self-custody',
    description:
      'Moving your bitcoin to a wallet where you hold the keys, and keeping your recovery words safe.',
    categorySlugs: ['hold-your-keys', 'wallets'],
  },
  {
    key: 'live-on-it',
    number: 4,
    name: 'Live on it',
    focus: 'Getting paid and spending',
    description: 'Receiving bitcoin as pay and spending it where it is accepted.',
    categorySlugs: ['live-on-it'],
  },
  {
    key: 'keep-records',
    number: 5,
    name: 'Keep records',
    focus: 'Tax',
    description: 'Tracking each buy, sale and spend so you can report it at tax time.',
    categorySlugs: ['keep-records'],
  },
];

export const WALLETS_CATEGORY_SLUGS = ['wallets'] as const;
export const COMPARISONS_CATEGORY_SLUGS = ['comparisons'] as const;

/** Partner groups for the stack, keyed by the partner `kind` field. */
export const STACK_GROUPS: IPartnerGroup[] = [
  { kind: 'exchange', label: 'Buy and stack', note: 'Stages 1 and 2 of the path' },
  { kind: 'hardware-wallet', label: 'Hold your keys', note: 'Stage 3 of the path' },
  { kind: 'tax-software', label: 'Keep records', note: 'Stage 5 of the path' },
];

export const RISK_LINE = "Bitcoin's price can fall fast and you can lose money.";
export const CUSTODY_RISK_LINE = 'If you lose your keys or recovery words, you can lose your bitcoin.';

/** The path stage a category belongs to, if any. */
export function stageForCategory(slug: string | null | undefined): IPathStage | undefined {
  if (!slug) return undefined;
  return PATH_STAGES.find((stage) => stage.categorySlugs.includes(slug));
}
