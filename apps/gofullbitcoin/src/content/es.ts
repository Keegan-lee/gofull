import type { ISiteCopy } from './types';

export const es: ISiteCopy = {
  description:
    'Cómo es lanzarse de lleno al bitcoin en Canadá: comprar y acumular, guardar tus propias llaves, cobrar y gastar, y llevar tus registros de impuestos.',
  heroTitle: '¿Cómo sería tu vida si te lanzaras de lleno al bitcoin?',
  startThePath: 'Empieza el camino',
  readTheGuides: 'Lee las guías',
  heroCaption: 'Cinco etapas, de la primera compra a ir con todo.',
  seeThePath: 'Ver el camino',
  pathHeading: 'El camino de la primera compra a ir con todo',
  pathIntro: 'Cinco etapas, en orden, y puedes quedarte en cualquiera. Cada etapa muestra las guías que la cubren.',
  stages: {
    start: { name: 'Empieza', focus: 'Tu primera compra', description: 'Elegir dónde comprar bitcoin en Canadá y hacer tu primera compra.' },
    stack: { name: 'Acumula', focus: 'Comprar con regularidad', description: 'Programar compras recurrentes para sumar bitcoin al ritmo que elijas.' },
    'hold-your-keys': {
      name: 'Guarda tus llaves',
      focus: 'Autocustodia',
      description: 'Pasar tu bitcoin a una billetera donde tú tienes las llaves, y guardar tus palabras de recuperación en un lugar seguro.',
    },
    'live-on-it': { name: 'Vive de él', focus: 'Cobrar y gastar', description: 'Recibir tu pago en bitcoin y gastarlo donde lo aceptan.' },
    'keep-records': { name: 'Lleva registros', focus: 'Impuestos', description: 'Anotar cada compra, venta y gasto para declararlos en temporada de impuestos.' },
  },
  stageLabel: (n) => `Etapa ${n}: `,
  stageChip: (n, name) => `Etapa ${n} del camino: ${name}`,
  stackHeading: 'El kit para lanzarte de lleno',
  stackIntro:
    'Servicios solo de bitcoin para cada etapa del camino. Cada uno indica dónde está disponible. Ganamos una comisión si te registras desde estos enlaces. No te cuesta nada extra.',
  stackGroups: {
    exchange: { label: 'Compra y acumula', note: 'Etapas 1 y 2 del camino' },
    'hardware-wallet': { label: 'Guarda tus llaves', note: 'Etapa 3 del camino' },
    'tax-software': { label: 'Lleva registros', note: 'Etapa 5 del camino' },
    fiat: { label: 'Herramientas fiat' },
  },
  choosingHeading: 'Cómo elegir lo que vas a usar',
  riskLine: 'El precio del bitcoin puede caer rápido y puedes perder dinero.',
  custodyRiskLine: 'Si pierdes tus llaves o tus palabras de recuperación, puedes perder tu bitcoin.',
  nav: { path: 'El camino', wallets: 'Billeteras', comparisons: 'Comparativas', stack: 'Kit' },
  blogDescription:
    'Guías de bitcoin de GoFullBitcoin: comprar y acumular, autocustodia y billeteras, cobrar y gastar, y registros de impuestos en Canadá.',
  tagDescription: (tag, site) => `Guías de bitcoin con la etiqueta "${tag}" en ${site}.`,
  glossaryTitle: 'Glosario de bitcoin',
  glossaryIntro:
    'Definiciones en lenguaje sencillo de las palabras que encuentras al comprar, guardar, gastar y declarar bitcoin. Cada término tiene una respuesta corta y una explicación más larga, y las guías enlazan aquí la primera vez que lo usan.',
  disclosures: {
    affiliate: (site, publisher) =>
      `${site} es propiedad de ${publisher}, que lo opera. Algunos enlaces de este sitio son enlaces de afiliados. Si compras o te registras desde uno, podemos ganar una comisión. No te cuesta nada extra.`,
    independence: 'Solo recomendamos productos y servicios enfocados en bitcoin. Las alianzas de afiliados nunca influyen en lo que escribimos.',
    advice: (site) =>
      `La información de ${site} es solo para fines educativos. No es asesoría financiera, de inversión ni legal. El precio del bitcoin puede caer rápido y puedes perder dinero. Revisa los detalles por tu cuenta antes de tomar una decisión financiera.`,
    bitcoinOnlyHeading: 'Solo bitcoin',
    bitcoinOnly: (site) =>
      `${site} cubre solo bitcoin. No promovemos, reseñamos ni recomendamos altcoins, tokens ni plataformas de varios activos. Todas nuestras alianzas son con empresas y servicios enfocados en bitcoin.`,
  },
  llms: {
    details: (site) =>
      `${site} es una publicación dedicada solo a bitcoin, para lectores de Canadá y de todo el mundo. Nuestras guías cubren cómo comprar y acumular bitcoin, guardar tus propias llaves, cobrar y gastar, y llevar registros de impuestos. No cubrimos altcoins.`,
    pathHeading: 'El camino para vivir con el estándar bitcoin',
    stageTitle: (n, name) => `Etapa ${n}, ${name}`,
    mainPages: 'Páginas principales',
    home: 'Inicio',
    allGuides: 'Todas las guías',
    everyGuide: 'cada guía publicada',
    everyTerm: 'cada término, de la A a la Z',
    disclosures: 'divulgaciones de afiliados y avisos financieros',
  },
  og: {
    defaultLabel: 'Guías para vivir con el estándar bitcoin',
    guidesLabel: 'Guías',
  },
};
