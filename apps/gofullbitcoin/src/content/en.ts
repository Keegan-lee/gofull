import type { ISiteCopy } from './types';

export const en: ISiteCopy = {
  description:
    'What going all in on bitcoin looks like in Canada: buying and stacking, holding your own keys, getting paid and spending, and keeping tax records.',
  heroTitle: 'What would your life look like if you went all in on bitcoin?',
  startThePath: 'Start the path',
  readTheGuides: 'Read the guides',
  heroCaption: 'Five stages, from first buy to fully in.',
  seeThePath: 'See the path',
  pathHeading: 'The path from first buy to fully in',
  pathIntro: 'Five stages, in order, and you can stop at any of them. Each stage lists the guides that cover it.',
  stages: {
    start: { name: 'Start', focus: 'Your first buy', description: 'Choosing where to buy bitcoin in Canada and making your first purchase.' },
    stack: { name: 'Stack', focus: 'Buying regularly', description: 'Setting up recurring buys so you add bitcoin on a schedule you choose.' },
    'hold-your-keys': {
      name: 'Hold your keys',
      focus: 'Self-custody',
      description: 'Moving your bitcoin to a wallet where you hold the keys, and keeping your recovery words safe.',
    },
    'live-on-it': { name: 'Live on it', focus: 'Getting paid and spending', description: 'Receiving bitcoin as pay and spending it where it is accepted.' },
    'keep-records': { name: 'Keep records', focus: 'Tax', description: 'Tracking each buy, sale and spend so you can report it at tax time.' },
  },
  stageLabel: (n) => `Stage ${n}: `,
  stageChip: (n, name) => `Stage ${n} of the path: ${name}`,
  stackHeading: 'The stack you\u2019d use to go all in',
  stackIntro:
    'Bitcoin-only services for each stage of the path. Each one lists where it is set up. We earn a commission if you sign up through these links. It costs you nothing extra.',
  stackGroups: {
    exchange: { label: 'Buy and stack', note: 'Stages 1 and 2 of the path' },
    'hardware-wallet': { label: 'Hold your keys', note: 'Stage 3 of the path' },
    'tax-software': { label: 'Keep records', note: 'Stage 5 of the path' },
    fiat: { label: 'Fiat tools' },
  },
  choosingHeading: 'Choosing what you\u2019ll use',
  riskLine: "Bitcoin's price can fall fast and you can lose money.",
  custodyRiskLine: 'If you lose your keys or recovery words, you can lose your bitcoin.',
  nav: { path: 'The path', wallets: 'Wallets', comparisons: 'Comparisons', stack: 'Stack' },
  blogDescription:
    'Bitcoin guides from GoFullBitcoin: buying and stacking, self-custody and wallets, getting paid and spending, and tax records in Canada.',
  tagDescription: (tag, site) => `Bitcoin guides tagged "${tag}" on ${site}.`,
  glossaryTitle: 'Bitcoin glossary',
  glossaryIntro:
    'Plain-language definitions of the words you meet when you buy, hold, spend and report bitcoin. Each term has a short answer and a longer explanation, and guides link here the first time they use one.',
  disclosures: {
    affiliate: (site, publisher) =>
      `${site} is owned and operated by ${publisher}. Some links on this site are affiliate links. If you buy or sign up through one, we may earn a commission. It costs you nothing extra.`,
    independence: 'We only recommend Bitcoin-focused products and services. Affiliate partnerships never influence what we write.',
    advice: (site) =>
      `The information on ${site} is for education only. It is not financial, investment or legal advice. Bitcoin\u2019s price can fall fast and you can lose money. Check the details yourself before you make a financial decision.`,
    bitcoinOnlyHeading: 'Bitcoin only',
    bitcoinOnly: (site) =>
      `${site} covers bitcoin only. We do not promote, review or recommend altcoins, tokens or multi-asset platforms. All our partner relationships are with Bitcoin-focused companies and services.`,
  },
  llms: {
    details: (site) =>
      `${site} is a Bitcoin-only publication for Canadians and global readers. Our guides cover buying and stacking bitcoin, holding your own keys, getting paid and spending, and keeping tax records. We do not cover altcoins.`,
    pathHeading: 'The path to living on a bitcoin standard',
    stageTitle: (n, name) => `Stage ${n}, ${name}`,
    mainPages: 'Main pages',
    home: 'Home',
    allGuides: 'All guides',
    everyGuide: 'every published guide',
    everyTerm: 'every term, A to Z',
    disclosures: 'affiliate disclosures and financial disclaimers',
  },
  og: {
    defaultLabel: 'Guides for living on a bitcoin standard',
    guidesLabel: 'Guides',
  },
};
