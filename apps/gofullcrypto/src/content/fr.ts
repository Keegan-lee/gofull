import type { ISiteCopy } from './types';

export const fr: ISiteCopy = {
  description:
    'À quoi ressemble le fait de miser à fond sur la crypto au Canada : comment l\u2019acheter, la détenir et la sécuriser, quelles plateformes, quels portefeuilles et quels outils fiscaux utiliser, et les risques en chemin.',
  sisterDescription:
    'À quoi ressemble le fait de miser à fond sur le bitcoin au Canada : acheter et accumuler, détenir ses propres clés, être payé et dépenser, et tenir ses registres fiscaux.',
  heroTitle: 'À quoi ressemblerait votre vie si vous misiez tout sur la crypto?',
  seeTheStack: 'Voir les outils',
  whereToStart: 'Par où commencer',
  heroCaption: 'Quatre volets d\u2019une vie crypto, un seul coffre à outils.',
  seeFourParts: 'Voir les quatre volets',
  areasHeading: 'Votre vie crypto, selon ce que vous faites',
  areas: {
    'buy-and-trade': {
      name: 'Acheter et échanger',
      description: 'Choisir une plateforme d\u2019échange, passer votre premier ordre et comprendre les frais que vous payez.',
    },
    'hold-and-secure': {
      name: 'Détenir et sécuriser',
      description: 'Guides sur les portefeuilles : retirer vos cryptos d\u2019une plateforme, portefeuilles matériels et sauvegarde des mots de récupération.',
    },
    'use-it': {
      name: 'S\u2019en servir',
      description: 'Payer en crypto, cartes crypto et applications du quotidien.',
    },
    'track-and-report': {
      name: 'Suivre et déclarer',
      description: 'Garder une trace de chaque opération et déclarer vos gains et pertes au moment des impôts.',
    },
  },
  stackHeading: 'Les outils pour miser à fond',
  stackIntro:
    'Une plateforme pour acheter, un portefeuille matériel pour détenir et un logiciel fiscal pour déclarer. Chaque service indique où il est offert. Nous touchons une commission si vous vous inscrivez au moyen de ces liens. Cela ne vous coûte rien de plus.',
  startHeading: 'Par où commencer',
  step: (n) => `Étape ${n} : `,
  steps: {
    'open-an-account': { name: 'Ouvrir un compte', description: 'Choisissez une plateforme qui sert le Canada et créez votre compte.' },
    'secure-a-wallet': { name: 'Sécuriser un portefeuille', description: 'Transférez ce que vous comptez garder dans un portefeuille dont vous contrôlez les clés.' },
    'keep-records': { name: 'Tenir des registres pour l\u2019impôt', description: 'Notez chaque achat, vente et échange dès votre première opération, avec les dates et les montants.' },
  },
  comparisonsHeading: 'Choisir entre les services',
  bitcoinOnly: 'Seulement le bitcoin?',
  stackGroups: { exchange: 'Plateforme d\u2019échange', 'hardware-wallet': 'Portefeuille matériel', 'tax-software': 'Impôts', fiat: 'Outils fiat' },
  riskLine: 'Le prix des cryptos peut chuter rapidement et vous pouvez perdre de l\u2019argent.',
  custodyRiskLine: 'Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre vos cryptos.',
  nav: {
    startHere: 'Commencer',
    wallets: 'Portefeuilles',
    comparisons: 'Comparatifs',
    stack: 'Outils',
    sister: (name) => `Seulement le bitcoin? ${name}`,
  },
  blogDescription:
    'Guides crypto de GoFullCrypto : acheter et échanger, portefeuilles et sécurité, utiliser la crypto au quotidien et registres fiscaux au Canada.',
  areaChip: (name) => `Votre vie crypto : ${name}`,
  glossaryTitle: 'Glossaire crypto',
  glossaryIntro:
    'Des définitions en langage clair des mots que vous croisez quand vous achetez, détenez, utilisez et déclarez des cryptos. Chaque terme a une réponse courte et une explication plus longue, et les guides renvoient ici la première fois qu\u2019ils l\u2019emploient.',
  disclosures: {
    independence:
      'Nos relations d\u2019affiliation n\u2019influencent pas ce que nous écrivons. Nous recommandons seulement des produits et services que nous jugeons utiles à nos lecteurs.',
    advice: (site) => [
      `L\u2019information publiée sur ${site} sert uniquement à des fins d\u2019éducation et d\u2019information. Ce n\u2019est pas un conseil financier, de placement ou juridique. Le prix des cryptos peut chuter rapidement et vous pouvez perdre de l\u2019argent.`,
      'Vérifiez les détails vous-même avant de prendre une décision de placement. Les rendements passés ne garantissent pas les rendements futurs. N\u2019investissez jamais plus que ce que vous pouvez vous permettre de perdre.',
    ],
    partners:
      'Nous avons des partenariats d\u2019affiliation avec certaines plateformes d\u2019échange de cryptomonnaies, certains fabricants de portefeuilles matériels et certains fournisseurs de logiciels fiscaux. Nous divulguons chaque partenariat dans l\u2019article où il apparaît.',
    linksNote: 'Les liens partenaires passent par des adresses de redirection /go/[partner] et portent les attributs rel="sponsored nofollow noopener".',
  },
  llms: {
    details: (site) =>
      `${site} est une publication sur les cryptomonnaies pour les Canadiens et les lecteurs du monde entier. Nos guides expliquent comment acheter, détenir, sécuriser et déclarer des cryptos au Canada, et quelles plateformes, quels portefeuilles et quels outils fiscaux utiliser.`,
    areasHeading: 'Votre vie crypto, selon ce que vous faites',
    mainPages: 'Pages principales',
    home: 'Accueil',
    allGuides: 'Tous les guides',
    everyGuide: 'chaque guide publié',
    everyTerm: 'chaque terme, de A à Z',
    disclosures: 'divulgations d\u2019affiliation et avertissements financiers',
    sister: 'notre site frère consacré uniquement au bitcoin',
  },
  og: {
    defaultLabel: 'Guides pour miser à fond sur la crypto',
    guidesLabel: 'Guides',
  },
};
