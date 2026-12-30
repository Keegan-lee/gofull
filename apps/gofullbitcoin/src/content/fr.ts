import type { ISiteCopy } from './types';

export const fr: ISiteCopy = {
  description:
    'À quoi ressemble le fait de miser à fond sur le bitcoin au Canada : acheter et accumuler, détenir ses propres clés, être payé et dépenser, et tenir ses registres fiscaux.',
  heroTitle: 'À quoi ressemblerait votre vie si vous misiez tout sur le bitcoin?',
  startThePath: 'Commencer le parcours',
  readTheGuides: 'Lire les guides',
  heroCaption: 'Cinq étapes, du premier achat jusqu\u2019à tout miser.',
  seeThePath: 'Voir le parcours',
  pathHeading: 'Le parcours, du premier achat jusqu\u2019à tout miser',
  pathIntro: 'Cinq étapes, dans l\u2019ordre, et vous pouvez vous arrêter à n\u2019importe laquelle. Chaque étape présente les guides qui la couvrent.',
  stages: {
    start: { name: 'Commencer', focus: 'Votre premier achat', description: 'Choisir où acheter du bitcoin au Canada et faire votre premier achat.' },
    stack: { name: 'Accumuler', focus: 'Acheter régulièrement', description: 'Mettre en place des achats récurrents pour ajouter du bitcoin au rythme que vous choisissez.' },
    'hold-your-keys': {
      name: 'Détenir vos clés',
      focus: 'Autogarde',
      description: 'Transférer votre bitcoin dans un portefeuille dont vous détenez les clés, et garder vos mots de récupération en sécurité.',
    },
    'live-on-it': { name: 'En vivre', focus: 'Être payé et dépenser', description: 'Recevoir votre paie en bitcoin et le dépenser là où il est accepté.' },
    'keep-records': { name: 'Tenir des registres', focus: 'Impôts', description: 'Noter chaque achat, vente et dépense pour pouvoir les déclarer au moment des impôts.' },
  },
  stageLabel: (n) => `Étape ${n} : `,
  stageChip: (n, name) => `Étape ${n} du parcours : ${name}`,
  stackHeading: 'Les outils pour miser à fond',
  stackIntro:
    'Des services axés uniquement sur le bitcoin pour chaque étape du parcours. Chacun indique où il est offert. Nous touchons une commission si vous vous inscrivez au moyen de ces liens. Cela ne vous coûte rien de plus.',
  stackGroups: {
    exchange: { label: 'Acheter et accumuler', note: 'Étapes 1 et 2 du parcours' },
    'hardware-wallet': { label: 'Détenir vos clés', note: 'Étape 3 du parcours' },
    'tax-software': { label: 'Tenir des registres', note: 'Étape 5 du parcours' },
    fiat: { label: 'Outils fiat' },
  },
  choosingHeading: 'Choisir ce que vous utiliserez',
  riskLine: 'Le prix du bitcoin peut chuter rapidement et vous pouvez perdre de l\u2019argent.',
  custodyRiskLine: 'Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre votre bitcoin.',
  nav: { path: 'Le parcours', wallets: 'Portefeuilles', comparisons: 'Comparatifs', stack: 'Outils' },
  blogDescription:
    'Guides bitcoin de GoFullBitcoin : acheter et accumuler, autogarde et portefeuilles, être payé et dépenser, et registres fiscaux au Canada.',
  tagDescription: (tag, site) => `Guides bitcoin avec l\u2019étiquette « ${tag} » sur ${site}.`,
  glossaryTitle: 'Glossaire bitcoin',
  glossaryIntro:
    'Des définitions en langage clair des mots que vous croisez quand vous achetez, détenez, dépensez et déclarez du bitcoin. Chaque terme a une réponse courte et une explication plus longue, et les guides renvoient ici la première fois qu\u2019ils l\u2019emploient.',
  disclosures: {
    affiliate: (site, publisher) =>
      `${site} appartient à ${publisher}, qui l\u2019exploite. Certains liens de ce site sont des liens d\u2019affiliation. Si vous achetez ou vous inscrivez au moyen de l\u2019un d\u2019eux, nous pourrions toucher une commission. Cela ne vous coûte rien de plus.`,
    independence: 'Nous recommandons seulement des produits et services axés sur le bitcoin. Nos partenariats d\u2019affiliation n\u2019influencent jamais ce que nous écrivons.',
    advice: (site) =>
      `L\u2019information publiée sur ${site} sert uniquement à des fins d\u2019éducation. Ce n\u2019est pas un conseil financier, de placement ou juridique. Le prix du bitcoin peut chuter rapidement et vous pouvez perdre de l\u2019argent. Vérifiez les détails vous-même avant de prendre une décision financière.`,
    bitcoinOnlyHeading: 'Seulement le bitcoin',
    bitcoinOnly: (site) =>
      `${site} couvre seulement le bitcoin. Nous ne faisons pas la promotion d\u2019altcoins, de jetons ou de plateformes multiactifs, et nous ne les évaluons ni ne les recommandons. Tous nos partenariats sont conclus avec des entreprises et des services axés sur le bitcoin.`,
  },
  llms: {
    details: (site) =>
      `${site} est une publication consacrée uniquement au bitcoin, pour les Canadiens et les lecteurs du monde entier. Nos guides couvrent l\u2019achat et l\u2019accumulation de bitcoin, la détention de vos propres clés, être payé et dépenser, et la tenue de registres fiscaux. Nous ne couvrons pas les altcoins.`,
    pathHeading: 'Le parcours vers une vie selon l\u2019étalon bitcoin',
    stageTitle: (n, name) => `Étape ${n}, ${name}`,
    mainPages: 'Pages principales',
    home: 'Accueil',
    allGuides: 'Tous les guides',
    everyGuide: 'chaque guide publié',
    everyTerm: 'chaque terme, de A à Z',
    disclosures: 'divulgations d\u2019affiliation et avertissements financiers',
  },
  og: {
    defaultLabel: 'Guides pour vivre selon l\u2019étalon bitcoin',
    guidesLabel: 'Guides',
  },
};
