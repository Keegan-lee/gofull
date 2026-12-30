/** Every piece of GoFullBitcoin copy that changes by language. English is the source. Bitcoin only: verify:seo checks these files. */
export type StageKey = 'start' | 'stack' | 'hold-your-keys' | 'live-on-it' | 'keep-records';

export interface ISiteCopy {
  description: string;
  heroTitle: string;
  startThePath: string;
  readTheGuides: string;
  heroCaption: string;
  seeThePath: string;
  pathHeading: string;
  pathIntro: string;
  stages: Record<StageKey, { name: string; focus: string; description: string }>;
  /** Screen-reader prefix before a stage name, e.g. "Stage 1: ". */
  stageLabel: (n: number) => string;
  /** Chip on guides and categories, e.g. "Stage 3 of the path: Hold your keys". */
  stageChip: (n: number, name: string) => string;
  stackHeading: string;
  stackIntro: string;
  stackGroups: Record<'exchange' | 'hardware-wallet' | 'tax-software', { label: string; note: string }> & {
    fiat: { label: string; note?: string };
  };
  choosingHeading: string;
  riskLine: string;
  custodyRiskLine: string;
  nav: {
    path: string;
    wallets: string;
    comparisons: string;
    stack: string;
  };
  blogDescription: string;
  tagDescription: (tag: string, siteName: string) => string;
  glossaryTitle: string;
  glossaryIntro: string;
  disclosures: {
    affiliate: (siteName: string, publisher: string) => string;
    independence: string;
    advice: (siteName: string) => string;
    bitcoinOnlyHeading: string;
    bitcoinOnly: (siteName: string) => string;
  };
  llms: {
    details: (siteName: string) => string;
    pathHeading: string;
    stageTitle: (n: number, name: string) => string;
    mainPages: string;
    home: string;
    allGuides: string;
    everyGuide: string;
    everyTerm: string;
    disclosures: string;
  };
  og: {
    defaultLabel: string;
    guidesLabel: string;
  };
}
