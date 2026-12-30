/** Every piece of GoFullCrypto copy that changes by language. English is the source. */
export interface ISiteCopy {
  description: string;
  sisterDescription: string;
  heroTitle: string;
  seeTheStack: string;
  whereToStart: string;
  heroCaption: string;
  seeFourParts: string;
  areasHeading: string;
  areas: Record<'buy-and-trade' | 'hold-and-secure' | 'use-it' | 'track-and-report', { name: string; description: string }>;
  stackHeading: string;
  stackIntro: string;
  startHeading: string;
  step: (n: number) => string;
  steps: Record<'open-an-account' | 'secure-a-wallet' | 'keep-records', { name: string; description: string }>;
  comparisonsHeading: string;
  bitcoinOnly: string;
  stackGroups: Record<'exchange' | 'hardware-wallet' | 'tax-software' | 'fiat', string>;
  riskLine: string;
  custodyRiskLine: string;
  nav: {
    startHere: string;
    wallets: string;
    comparisons: string;
    stack: string;
    sister: (name: string) => string;
  };
  blogDescription: string;
  areaChip: (name: string) => string;
  glossaryTitle: string;
  glossaryIntro: string;
  disclosures: {
    independence: string;
    advice: (siteName: string) => string[];
    partners: string;
    linksNote: string;
  };
  llms: {
    details: (siteName: string) => string;
    areasHeading: string;
    mainPages: string;
    home: string;
    allGuides: string;
    everyGuide: string;
    everyTerm: string;
    disclosures: string;
    sister: string;
  };
  og: {
    defaultLabel: string;
    guidesLabel: string;
  };
}
