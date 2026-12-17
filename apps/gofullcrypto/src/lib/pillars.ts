import type { IPartnerGroup } from '@gofull/blog/components';

/**
 * GoFullCrypto's information architecture: the jobs in a crypto life, the
 * first steps, and the stack of tools. Labels and Sanity category slugs live
 * here so they can be remapped once keyword data exists. None of these slugs
 * exist in Sanity yet; an area with no matching category shows its line only.
 */
export interface ILifeArea {
  key: string;
  name: string;
  description: string;
  categorySlugs: readonly string[];
}

export const LIFE_AREAS: readonly ILifeArea[] = [
  {
    key: 'buy-and-trade',
    name: 'Buy and trade',
    description: 'Choosing an exchange, placing your first order and understanding the fees you pay.',
    categorySlugs: ['buy-and-trade'],
  },
  {
    key: 'hold-and-secure',
    name: 'Hold and secure',
    description: 'Wallet guides: moving coins off an exchange, hardware wallets and backing up recovery words.',
    categorySlugs: ['hold-and-secure', 'wallets'],
  },
  {
    key: 'use-it',
    name: 'Use it',
    description: 'Paying with crypto, crypto cards and the apps you would use day to day.',
    categorySlugs: ['use-it'],
  },
  {
    key: 'track-and-report',
    name: 'Track and report',
    description: 'Keeping a record of every trade and reporting gains and losses at tax time.',
    categorySlugs: ['track-and-report'],
  },
];

export interface IStartStep {
  key: string;
  name: string;
  description: string;
  categorySlugs: readonly string[];
}

/** "Where to start": a real sequence, so it is numbered on the page. */
export const START_STEPS: readonly IStartStep[] = [
  {
    key: 'open-an-account',
    name: 'Open an account',
    description: 'Pick an exchange that serves Canada and set up your account.',
    categorySlugs: ['start-here', 'buy-and-trade'],
  },
  {
    key: 'secure-a-wallet',
    name: 'Secure a wallet',
    description: 'Move what you plan to hold into a wallet where you control the keys.',
    categorySlugs: ['start-here', 'hold-and-secure', 'wallets'],
  },
  {
    key: 'keep-records',
    name: 'Keep records for tax',
    description: 'Record each buy, sale and swap from your first trade, with dates and amounts.',
    categorySlugs: ['start-here', 'track-and-report'],
  },
];

export const START_HERE_CATEGORY_SLUGS = ['start-here'] as const;
export const WALLETS_CATEGORY_SLUGS = ['wallets'] as const;
export const COMPARISONS_CATEGORY_SLUGS = ['comparisons'] as const;

/** Partner groups for the stack, keyed by the partner `kind` field. */
export const STACK_GROUPS: IPartnerGroup[] = [
  { kind: 'exchange', label: 'Exchange' },
  { kind: 'hardware-wallet', label: 'Hardware wallet' },
  { kind: 'tax-software', label: 'Tax' },
];

export const RISK_LINE = 'Crypto prices can fall fast and you can lose money.';
export const CUSTODY_RISK_LINE = 'If you lose your keys or recovery words, you can lose your crypto.';

/** The life area a category belongs to, if any. */
export function areaForCategory(slug: string | null | undefined): ILifeArea | undefined {
  if (!slug) return undefined;
  return LIFE_AREAS.find((area) => area.categorySlugs.includes(slug));
}
