/**
 * Interface strings shared by both sites, one dictionary per language.
 *
 * Site-specific copy (taglines, home page, pillars, glossary terms) lives in
 * each app's src/content. Keep these sentences plain and short, in the same
 * voice as the English. French is Canadian French; Spanish is neutral Latin
 * American Spanish with "tú", understood in Spain too; Hindi keeps the common
 * English loanwords Indian finance apps use (वॉलेट, एक्सचेंज, गाइड).
 */
import type { Locale } from './i18n';

export interface IUiStrings {
  skipToContent: string;
  home: string;
  menu: string;
  close: string;
  mainNav: string;
  footerNav: string;
  breadcrumb: string;
  language: string;

  guides: string;
  glossary: string;
  disclosures: string;
  publishedBy: (siteName: string, publisher: string) => string;
  someLinksPay: string;
  seeDisclosures: string;

  termCount: (count: number) => string;
  jumpToLetter: string;
  relatedTerms: string;
  guidesUsingTerm: string;
  previousTerm: string;
  nextTerm: string;
  allTerms: string;
  moreTerms: string;
  whatItMeans: (term: string) => string;

  noGuides: string;
  noGuidesInLanguage: string;
  englishFallback: string;
  inEnglish: string;
  by: string;
  updated: string;
  published: string;
  minRead: (minutes: number) => string;
  questionsPeopleAsk: string;
  keepReading: string;
  moreIn: (category: string) => string;
  servicesReviewed: string;
  guidesBy: (name: string) => string;
  articlesBy: (name: string) => string;
  guidesTagged: (tag: string) => string;
  tagDescription: (tag: string, siteName: string) => string;
  author: string;
  guideCount: (count: number) => string;
  categories: string;
  latestGuides: string;
  seeAllGuides: string;
  allGuides: string;

  onThisPage: string;
  tableOfContents: string;
  backToTop: string;
  sidebar: string;
  shareThisGuide: string;
  shareOnX: string;

  affiliateDisclosure: string;
  affiliateNote: (partners: string) => string;
  and: string;

  partnerKinds: Record<string, string>;
  otherTools: string;
  service: string;
  signUpWith: (name: string) => string;
  buyWith: (name: string) => string;
  weEarnCommission: string;
  setUpWorldwide: string;
  setUpFor: (countries: string) => string;
  fallbackPartners: string;
  noServices: string;

  notFoundTitle: string;
  browseGuides: string;
  goHome: string;

  disclosuresTitle: string;
  disclosuresDescription: (siteName: string) => string;
  affiliateLinks: string;
  ownedBy: (siteName: string, publisher: string) => string;
  notAdvice: string;
  partnerRelationships: string;
  currentPartners: string;
  policies: string;
}

const en: IUiStrings = {
  skipToContent: 'Skip to content',
  home: 'Home',
  menu: 'Menu',
  close: 'Close',
  mainNav: 'Main',
  footerNav: 'Footer',
  breadcrumb: 'Breadcrumb',
  language: 'Language',

  guides: 'Guides',
  glossary: 'Glossary',
  disclosures: 'Disclosures',
  publishedBy: (site, publisher) => `${site} is published by ${publisher}.`,
  someLinksPay: 'Some links pay us a commission.',
  seeDisclosures: 'See disclosures.',

  termCount: (n) => `${n} terms, A to Z.`,
  jumpToLetter: 'Jump to letter',
  relatedTerms: 'Related terms',
  guidesUsingTerm: 'Guides that use this term',
  previousTerm: 'Previous term',
  nextTerm: 'Next term',
  allTerms: 'All terms',
  moreTerms: 'More terms',
  whatItMeans: (term) => `${term}: what it means`,

  noGuides: 'No guides here yet.',
  noGuidesInLanguage: 'No guides in English yet.',
  englishFallback: '',
  inEnglish: '',
  by: 'By',
  updated: 'Updated',
  published: 'Published',
  minRead: (n) => `${n} min read.`,
  questionsPeopleAsk: 'Questions people ask',
  keepReading: 'Keep reading',
  moreIn: (category) => `More in ${category}`,
  servicesReviewed: 'Services reviewed',
  guidesBy: (name) => `Guides by ${name}`,
  articlesBy: (name) => `Articles by ${name}`,
  guidesTagged: (tag) => `Guides tagged \u201c${tag}\u201d`,
  tagDescription: (tag, site) => `Guides tagged "${tag}" on ${site}.`,
  author: 'Author',
  guideCount: (n) => (n === 1 ? '1 guide' : `${n} guides`),
  categories: 'Categories',
  latestGuides: 'Latest guides',
  seeAllGuides: 'See all guides',
  allGuides: 'All guides',

  onThisPage: 'On this page',
  tableOfContents: 'Table of contents',
  backToTop: 'Back to top',
  sidebar: 'Sidebar',
  shareThisGuide: 'Share this guide',
  shareOnX: 'Share on X',

  affiliateDisclosure: 'Affiliate disclosure',
  affiliateNote: (partners) =>
    `We earn a commission if you sign up with ${partners} through links on this page. It costs you nothing extra and doesn\u2019t change what we write.`,
  and: 'and',

  partnerKinds: {
    exchange: 'Exchange',
    'hardware-wallet': 'Hardware wallet',
    'tax-software': 'Tax software',
    custody: 'Custody',
    defi: 'DeFi',
    education: 'Education',
    fiat: 'Fiat money transfers',
    other: 'Other',
  },
  otherTools: 'Other tools',
  service: 'Service',
  signUpWith: (name) => `Sign up with ${name}`,
  buyWith: (name) => `Buy with ${name}`,
  weEarnCommission: 'We earn a commission',
  setUpWorldwide: 'Set up worldwide',
  setUpFor: (countries) => `Set up for ${countries}`,
  fallbackPartners:
    'We haven\u2019t picked services for your country yet. These are the ones we recommend in the meantime. Each one lists where it is set up, so check that it serves you before you sign up.',
  noServices: 'No services are listed for your country yet.',

  notFoundTitle: 'That page doesn\u2019t exist.',
  browseGuides: 'Browse the guides',
  goHome: 'Go to the home page',

  disclosuresTitle: 'Disclosures',
  disclosuresDescription: (site) => `Affiliate disclosures and financial disclaimers for ${site}.`,
  affiliateLinks: 'Affiliate links',
  ownedBy: (site, publisher) =>
    `${site} is owned and operated by ${publisher}. Some links on this site are affiliate links. If you buy or sign up through one, we may earn a commission. It costs you nothing extra.`,
  notAdvice: 'Not financial advice',
  partnerRelationships: 'Partner relationships',
  currentPartners: 'Current partners',
  policies: 'Policies',
};

const fr: IUiStrings = {
  skipToContent: 'Aller au contenu',
  home: 'Accueil',
  menu: 'Menu',
  close: 'Fermer',
  mainNav: 'Principal',
  footerNav: 'Pied de page',
  breadcrumb: "Fil d'Ariane",
  language: 'Langue',

  guides: 'Guides',
  glossary: 'Glossaire',
  disclosures: 'Divulgations',
  publishedBy: (site, publisher) => `${site} est publié par ${publisher}.`,
  someLinksPay: 'Certains liens nous versent une commission.',
  seeDisclosures: 'Voir les divulgations.',

  termCount: (n) => `${n} termes, de A à Z.`,
  jumpToLetter: 'Aller à la lettre',
  relatedTerms: 'Termes liés',
  guidesUsingTerm: 'Guides qui utilisent ce terme',
  previousTerm: 'Terme précédent',
  nextTerm: 'Terme suivant',
  allTerms: 'Tous les termes',
  moreTerms: 'Autres termes',
  whatItMeans: (term) => `${term} : définition`,

  noGuides: 'Aucun guide pour l\u2019instant.',
  noGuidesInLanguage: 'Aucun guide en français pour l\u2019instant.',
  englishFallback: 'Ces guides sont en anglais pour l\u2019instant.',
  inEnglish: 'En anglais',
  by: 'Par',
  updated: 'Mis à jour le',
  published: 'Publié le',
  minRead: (n) => `${n} min de lecture.`,
  questionsPeopleAsk: 'Questions fréquentes',
  keepReading: 'À lire aussi',
  moreIn: (category) => `Plus dans ${category}`,
  servicesReviewed: 'Services évalués',
  guidesBy: (name) => `Guides de ${name}`,
  articlesBy: (name) => `Articles de ${name}`,
  guidesTagged: (tag) => `Guides avec l\u2019étiquette « ${tag} »`,
  tagDescription: (tag, site) => `Guides avec l\u2019étiquette « ${tag} » sur ${site}.`,
  author: 'Auteur',
  guideCount: (n) => (n === 1 ? '1 guide' : `${n} guides`),
  categories: 'Catégories',
  latestGuides: 'Derniers guides',
  seeAllGuides: 'Voir tous les guides',
  allGuides: 'Tous les guides',

  onThisPage: 'Sur cette page',
  tableOfContents: 'Table des matières',
  backToTop: 'Retour en haut',
  sidebar: 'Barre latérale',
  shareThisGuide: 'Partager ce guide',
  shareOnX: 'Partager sur X',

  affiliateDisclosure: 'Divulgation d\u2019affiliation',
  affiliateNote: (partners) =>
    `Nous touchons une commission si vous vous inscrivez chez ${partners} au moyen des liens de cette page. Cela ne vous coûte rien de plus et ne change rien à ce que nous écrivons.`,
  and: 'et',

  partnerKinds: {
    exchange: 'Plateforme d\u2019échange',
    'hardware-wallet': 'Portefeuille matériel',
    'tax-software': 'Logiciel fiscal',
    custody: 'Garde',
    defi: 'DeFi',
    education: 'Formation',
    fiat: 'Transferts en monnaie fiduciaire',
    other: 'Autre',
  },
  otherTools: 'Autres outils',
  service: 'Service',
  signUpWith: (name) => `S\u2019inscrire chez ${name}`,
  buyWith: (name) => `Acheter avec ${name}`,
  weEarnCommission: 'Nous touchons une commission',
  setUpWorldwide: 'Offert partout dans le monde',
  setUpFor: (countries) => `Offert pour : ${countries}`,
  fallbackPartners:
    'Nous n\u2019avons pas encore choisi de services pour votre pays. Voici ceux que nous recommandons en attendant. Chacun indique où il est offert : vérifiez qu\u2019il vous sert avant de vous inscrire.',
  noServices: 'Aucun service n\u2019est encore proposé pour votre pays.',

  notFoundTitle: 'Cette page n\u2019existe pas.',
  browseGuides: 'Parcourir les guides',
  goHome: 'Aller à l\u2019accueil',

  disclosuresTitle: 'Divulgations',
  disclosuresDescription: (site) => `Divulgations d\u2019affiliation et avertissements financiers de ${site}.`,
  affiliateLinks: 'Liens d\u2019affiliation',
  ownedBy: (site, publisher) =>
    `${site} appartient à ${publisher}, qui l\u2019exploite. Certains liens de ce site sont des liens d\u2019affiliation. Si vous achetez ou vous inscrivez au moyen de l\u2019un d\u2019eux, nous pouvons toucher une commission. Cela ne vous coûte rien de plus.`,
  notAdvice: 'Pas un conseil financier',
  partnerRelationships: 'Relations avec nos partenaires',
  currentPartners: 'Partenaires actuels',
  policies: 'Politiques',
};

const es: IUiStrings = {
  skipToContent: 'Ir al contenido',
  home: 'Inicio',
  menu: 'Menú',
  close: 'Cerrar',
  mainNav: 'Principal',
  footerNav: 'Pie de página',
  breadcrumb: 'Ruta de navegación',
  language: 'Idioma',

  guides: 'Guías',
  glossary: 'Glosario',
  disclosures: 'Divulgaciones',
  publishedBy: (site, publisher) => `${site} es una publicación de ${publisher}.`,
  someLinksPay: 'Algunos enlaces nos pagan una comisión.',
  seeDisclosures: 'Ver divulgaciones.',

  termCount: (n) => `${n} términos, de la A a la Z.`,
  jumpToLetter: 'Ir a la letra',
  relatedTerms: 'Términos relacionados',
  guidesUsingTerm: 'Guías que usan este término',
  previousTerm: 'Término anterior',
  nextTerm: 'Término siguiente',
  allTerms: 'Todos los términos',
  moreTerms: 'Más términos',
  whatItMeans: (term) => `${term}: qué significa`,

  noGuides: 'Todavía no hay guías aquí.',
  noGuidesInLanguage: 'Todavía no hay guías en español.',
  englishFallback: 'Por ahora, estas guías están en inglés.',
  inEnglish: 'En inglés',
  by: 'Por',
  updated: 'Actualizado el',
  published: 'Publicado el',
  minRead: (n) => `${n} min de lectura.`,
  questionsPeopleAsk: 'Preguntas frecuentes',
  keepReading: 'Sigue leyendo',
  moreIn: (category) => `Más en ${category}`,
  servicesReviewed: 'Servicios analizados',
  guidesBy: (name) => `Guías de ${name}`,
  articlesBy: (name) => `Artículos de ${name}`,
  guidesTagged: (tag) => `Guías con la etiqueta \u201c${tag}\u201d`,
  tagDescription: (tag, site) => `Guías con la etiqueta "${tag}" en ${site}.`,
  author: 'Autor',
  guideCount: (n) => (n === 1 ? '1 guía' : `${n} guías`),
  categories: 'Categorías',
  latestGuides: 'Guías recientes',
  seeAllGuides: 'Ver todas las guías',
  allGuides: 'Todas las guías',

  onThisPage: 'En esta página',
  tableOfContents: 'Índice',
  backToTop: 'Volver arriba',
  sidebar: 'Barra lateral',
  shareThisGuide: 'Comparte esta guía',
  shareOnX: 'Compartir en X',

  affiliateDisclosure: 'Divulgación de afiliados',
  affiliateNote: (partners) =>
    `Ganamos una comisión si te registras en ${partners} desde los enlaces de esta página. No te cuesta nada extra y no cambia lo que escribimos.`,
  and: 'y',

  partnerKinds: {
    exchange: 'Exchange',
    'hardware-wallet': 'Billetera física',
    'tax-software': 'Software de impuestos',
    custody: 'Custodia',
    defi: 'DeFi',
    education: 'Educación',
    fiat: 'Transferencias de dinero fiat',
    other: 'Otro',
  },
  otherTools: 'Otras herramientas',
  service: 'Servicio',
  signUpWith: (name) => `Regístrate en ${name}`,
  buyWith: (name) => `Compra con ${name}`,
  weEarnCommission: 'Ganamos una comisión',
  setUpWorldwide: 'Disponible en todo el mundo',
  setUpFor: (countries) => `Disponible en: ${countries}`,
  fallbackPartners:
    'Todavía no elegimos servicios para tu país. Mientras tanto, estos son los que recomendamos. Cada uno indica dónde está disponible: confirma que te dé servicio antes de registrarte.',
  noServices: 'Todavía no hay servicios para tu país.',

  notFoundTitle: 'Esta página no existe.',
  browseGuides: 'Ver las guías',
  goHome: 'Ir al inicio',

  disclosuresTitle: 'Divulgaciones',
  disclosuresDescription: (site) => `Divulgaciones de afiliados y avisos financieros de ${site}.`,
  affiliateLinks: 'Enlaces de afiliados',
  ownedBy: (site, publisher) =>
    `${site} es propiedad de ${publisher}, que lo opera. Algunos enlaces de este sitio son enlaces de afiliados. Si compras o te registras a través de uno, podemos ganar una comisión. No te cuesta nada extra.`,
  notAdvice: 'No es asesoría financiera',
  partnerRelationships: 'Relación con nuestros socios',
  currentPartners: 'Socios actuales',
  policies: 'Políticas',
};

const hi: IUiStrings = {
  skipToContent: 'मुख्य सामग्री पर जाएँ',
  home: 'होम',
  menu: 'मेन्यू',
  close: 'बंद करें',
  mainNav: 'मुख्य',
  footerNav: 'फ़ुटर',
  breadcrumb: 'आप यहाँ हैं',
  language: 'भाषा',

  guides: 'गाइड',
  glossary: 'शब्दकोश',
  disclosures: 'प्रकटीकरण',
  publishedBy: (site, publisher) => `${site} को ${publisher} प्रकाशित करती है।`,
  someLinksPay: 'कुछ लिंक से हमें कमीशन मिलता है।',
  seeDisclosures: 'प्रकटीकरण देखें।',

  termCount: (n) => `${n} शब्द, क्रम से।`,
  jumpToLetter: 'अक्षर पर जाएँ',
  relatedTerms: 'संबंधित शब्द',
  guidesUsingTerm: 'इस शब्द वाली गाइड',
  previousTerm: 'पिछला शब्द',
  nextTerm: 'अगला शब्द',
  allTerms: 'सभी शब्द',
  moreTerms: 'और शब्द',
  whatItMeans: (term) => `${term}: इसका क्या मतलब है`,

  noGuides: 'यहाँ अभी कोई गाइड नहीं है।',
  noGuidesInLanguage: 'हिन्दी में अभी कोई गाइड नहीं है।',
  englishFallback: 'ये गाइड अभी अंग्रेज़ी में हैं।',
  inEnglish: 'अंग्रेज़ी में',
  by: 'लेखक:',
  updated: 'अपडेट:',
  published: 'प्रकाशित:',
  minRead: (n) => `पढ़ने में ${n} मिनट।`,
  questionsPeopleAsk: 'अक्सर पूछे जाने वाले सवाल',
  keepReading: 'आगे पढ़ें',
  moreIn: (category) => `${category} में और`,
  servicesReviewed: 'जिन सेवाओं की समीक्षा की गई',
  guidesBy: (name) => `${name} की गाइड`,
  articlesBy: (name) => `${name} के लेख`,
  guidesTagged: (tag) => `\u201c${tag}\u201d टैग वाली गाइड`,
  tagDescription: (tag, site) => `${site} पर "${tag}" टैग वाली गाइड।`,
  author: 'लेखक',
  guideCount: (n) => `${n} गाइड`,
  categories: 'श्रेणियाँ',
  latestGuides: 'नई गाइड',
  seeAllGuides: 'सभी गाइड देखें',
  allGuides: 'सभी गाइड',

  onThisPage: 'इस पेज पर',
  tableOfContents: 'विषय-सूची',
  backToTop: 'ऊपर जाएँ',
  sidebar: 'साइडबार',
  shareThisGuide: 'यह गाइड शेयर करें',
  shareOnX: 'X पर शेयर करें',

  affiliateDisclosure: 'एफ़िलिएट प्रकटीकरण',
  affiliateNote: (partners) =>
    `अगर आप इस पेज के लिंक से ${partners} पर साइन अप करते हैं, तो हमें कमीशन मिलता है। इससे आपको कोई अतिरिक्त खर्च नहीं होता और हम जो लिखते हैं, वह नहीं बदलता।`,
  and: 'और',

  partnerKinds: {
    exchange: 'एक्सचेंज',
    'hardware-wallet': 'हार्डवेयर वॉलेट',
    'tax-software': 'टैक्स सॉफ़्टवेयर',
    custody: 'कस्टडी',
    defi: 'DeFi',
    education: 'शिक्षा',
    fiat: 'फ़िएट पैसे का ट्रांसफ़र',
    other: 'अन्य',
  },
  otherTools: 'अन्य टूल',
  service: 'सेवा',
  signUpWith: (name) => `${name} पर साइन अप करें`,
  buyWith: (name) => `${name} से खरीदें`,
  weEarnCommission: 'हमें कमीशन मिलता है',
  setUpWorldwide: 'दुनिया भर में उपलब्ध',
  setUpFor: (countries) => `उपलब्ध: ${countries}`,
  fallbackPartners:
    'हमने अभी आपके देश के लिए सेवाएँ नहीं चुनी हैं। तब तक हम इन्हें सुझाते हैं। हर सेवा बताती है कि वह कहाँ उपलब्ध है, इसलिए साइन अप करने से पहले देख लें कि वह आपके देश में काम करती है।',
  noServices: 'आपके देश के लिए अभी कोई सेवा नहीं है।',

  notFoundTitle: 'यह पेज मौजूद नहीं है।',
  browseGuides: 'गाइड देखें',
  goHome: 'होम पेज पर जाएँ',

  disclosuresTitle: 'प्रकटीकरण',
  disclosuresDescription: (site) => `${site} के एफ़िलिएट प्रकटीकरण और वित्तीय अस्वीकरण।`,
  affiliateLinks: 'एफ़िलिएट लिंक',
  ownedBy: (site, publisher) =>
    `${site} का स्वामित्व और संचालन ${publisher} के पास है। इस साइट के कुछ लिंक एफ़िलिएट लिंक हैं। अगर आप इनमें से किसी लिंक से कुछ खरीदते हैं या साइन अप करते हैं, तो हमें कमीशन मिल सकता है। इससे आपको कोई अतिरिक्त खर्च नहीं होता।`,
  notAdvice: 'यह वित्तीय सलाह नहीं है',
  partnerRelationships: 'पार्टनर के साथ संबंध',
  currentPartners: 'मौजूदा पार्टनर',
  policies: 'नीतियाँ',
};

export const UI: Record<Locale, IUiStrings> = { en, fr, es, hi };

export function uiStrings(locale: Locale): IUiStrings {
  return UI[locale];
}

/** "A, B and C" in the locale. */
export function joinList(locale: Locale, names: string[]): string {
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} ${UI[locale].and} ${names[names.length - 1]}`;
}
