import type { ISiteCopy } from './types';

export const en: ISiteCopy = {
  description:
    'What going all in on crypto looks like in Canada: how to buy, hold and secure it, which exchanges, wallets and tax tools to use, and the risks along the way.',
  sisterDescription:
    'What going all in on bitcoin looks like in Canada: buying and stacking, holding your own keys, getting paid and spending, and keeping tax records.',
  heroTitle: 'What would your life look like if you went all in on crypto?',
  seeTheStack: 'See the stack',
  whereToStart: 'Where to start',
  heroCaption: 'Four parts of a crypto life, one stack.',
  seeFourParts: 'See the four parts',
  areasHeading: 'Your crypto life, by what you\u2019re doing',
  areas: {
    'buy-and-trade': {
      name: 'Buy and trade',
      description: 'Choosing an exchange, placing your first order and understanding the fees you pay.',
    },
    'hold-and-secure': {
      name: 'Hold and secure',
      description: 'Wallet guides: moving coins off an exchange, hardware wallets and backing up recovery words.',
    },
    'use-it': {
      name: 'Use it',
      description: 'Paying with crypto, crypto cards and the apps you would use day to day.',
    },
    'track-and-report': {
      name: 'Track and report',
      description: 'Keeping a record of every trade and reporting gains and losses at tax time.',
    },
  },
  stackHeading: 'The stack you\u2019d use to go all in',
  stackIntro:
    'An exchange to buy, a hardware wallet to hold and tax software to report. Each service lists where it is set up. We earn a commission if you sign up through these links. It costs you nothing extra.',
  startHeading: 'Where to start',
  step: (n) => `Step ${n}: `,
  steps: {
    'open-an-account': { name: 'Open an account', description: 'Pick an exchange that serves Canada and set up your account.' },
    'secure-a-wallet': { name: 'Secure a wallet', description: 'Move what you plan to hold into a wallet where you control the keys.' },
    'keep-records': { name: 'Keep records for tax', description: 'Record each buy, sale and swap from your first trade, with dates and amounts.' },
  },
  comparisonsHeading: 'Choosing between services',
  bitcoinOnly: 'Bitcoin only?',
  stackGroups: { exchange: 'Exchange', 'hardware-wallet': 'Hardware wallet', 'tax-software': 'Tax', fiat: 'Fiat tools' },
  riskLine: 'Crypto prices can fall fast and you can lose money.',
  custodyRiskLine: 'If you lose your keys or recovery words, you can lose your crypto.',
  nav: {
    startHere: 'Start here',
    wallets: 'Wallets',
    comparisons: 'Comparisons',
    stack: 'Stack',
    sister: (name) => `Bitcoin only? ${name}`,
  },
  blogDescription:
    'Crypto guides from GoFullCrypto: buying and trading, wallets and security, using crypto day to day, and tax records in Canada.',
  areaChip: (name) => `Your crypto life: ${name}`,
  glossaryTitle: 'Crypto glossary',
  glossaryIntro:
    'Plain-language definitions of the words you meet when you buy, hold, use and report crypto. Each term has a short answer and a longer explanation, and guides link here the first time they use one.',
  disclosures: {
    independence:
      'Our affiliate relationships don\u2019t influence what we write. We only recommend products and services we believe are useful to our readers.',
    advice: (site) => [
      `The information on ${site} is for education and information only. It is not financial, investment or legal advice. Crypto prices can fall fast and you can lose money.`,
      'Check the details yourself before you make an investment decision. Past performance doesn\u2019t predict future results. Never invest more than you can afford to lose.',
    ],
    partners:
      'We have affiliate partnerships with some cryptocurrency exchanges, hardware wallet makers and tax software providers. We disclose each partnership on the article where it appears.',
    linksNote: 'Partner links go through /go/[partner] redirect URLs and carry rel="sponsored nofollow noopener" attributes.',
  },
  llms: {
    details: (site) =>
      `${site} is a cryptocurrency publication for Canadians and global readers. Our guides cover how to buy, hold, secure and report crypto in Canada, and which exchanges, wallets and tax tools to use.`,
    areasHeading: 'Your crypto life, by what you are doing',
    mainPages: 'Main pages',
    home: 'Home',
    allGuides: 'All guides',
    everyGuide: 'every published guide',
    everyTerm: 'every term, A to Z',
    disclosures: 'affiliate disclosures and financial disclaimers',
    sister: 'our Bitcoin-only sister site',
  },
  og: {
    defaultLabel: 'Guides for going all in on crypto',
    guidesLabel: 'Guides',
  },
};
