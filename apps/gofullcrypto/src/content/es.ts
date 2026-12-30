import type { ISiteCopy } from './types';

export const es: ISiteCopy = {
  description:
    'Cómo es lanzarse de lleno a las criptomonedas en Canadá: cómo comprarlas, guardarlas y protegerlas, qué exchanges, billeteras y herramientas de impuestos usar, y los riesgos en el camino.',
  sisterDescription:
    'Cómo es lanzarse de lleno al bitcoin en Canadá: comprar y acumular, guardar tus propias llaves, cobrar y gastar, y llevar tus registros de impuestos.',
  heroTitle: '¿Cómo sería tu vida si te lanzaras de lleno a las criptomonedas?',
  seeTheStack: 'Ver el kit',
  whereToStart: 'Por dónde empezar',
  heroCaption: 'Cuatro partes de una vida cripto, un solo kit.',
  seeFourParts: 'Ver las cuatro partes',
  areasHeading: 'Tu vida cripto, según lo que estés haciendo',
  areas: {
    'buy-and-trade': {
      name: 'Comprar y operar',
      description: 'Elegir un exchange, hacer tu primera orden y entender las comisiones que pagas.',
    },
    'hold-and-secure': {
      name: 'Guardar y proteger',
      description: 'Guías de billeteras: sacar tus monedas de un exchange, billeteras físicas y respaldo de las palabras de recuperación.',
    },
    'use-it': {
      name: 'Usarlas',
      description: 'Pagar con cripto, tarjetas cripto y las apps que usarías en el día a día.',
    },
    'track-and-report': {
      name: 'Registrar y declarar',
      description: 'Llevar registro de cada operación y declarar ganancias y pérdidas en temporada de impuestos.',
    },
  },
  stackHeading: 'El kit para lanzarte de lleno',
  stackIntro:
    'Un exchange para comprar, una billetera física para guardar y un software de impuestos para declarar. Cada servicio indica dónde está disponible. Ganamos una comisión si te registras desde estos enlaces. No te cuesta nada extra.',
  startHeading: 'Por dónde empezar',
  step: (n) => `Paso ${n}: `,
  steps: {
    'open-an-account': { name: 'Abre una cuenta', description: 'Elige un exchange que opere en Canadá y crea tu cuenta.' },
    'secure-a-wallet': { name: 'Protege una billetera', description: 'Pasa lo que piensas conservar a una billetera donde tú controlas las llaves.' },
    'keep-records': { name: 'Guarda registros para impuestos', description: 'Anota cada compra, venta e intercambio desde tu primera operación, con fechas y montos.' },
  },
  comparisonsHeading: 'Cómo elegir entre servicios',
  bitcoinOnly: '¿Solo bitcoin?',
  stackGroups: { exchange: 'Exchange', 'hardware-wallet': 'Billetera física', 'tax-software': 'Impuestos', fiat: 'Herramientas fiat' },
  riskLine: 'El precio de las criptomonedas puede caer rápido y puedes perder dinero.',
  custodyRiskLine: 'Si pierdes tus llaves o tus palabras de recuperación, puedes perder tus criptomonedas.',
  nav: {
    startHere: 'Empieza aquí',
    wallets: 'Billeteras',
    comparisons: 'Comparativas',
    stack: 'Kit',
    sister: (name) => `¿Solo bitcoin? ${name}`,
  },
  blogDescription:
    'Guías cripto de GoFullCrypto: comprar y operar, billeteras y seguridad, usar cripto en el día a día y registros de impuestos en Canadá.',
  areaChip: (name) => `Tu vida cripto: ${name}`,
  glossaryTitle: 'Glosario cripto',
  glossaryIntro:
    'Definiciones en lenguaje sencillo de las palabras que encuentras al comprar, guardar, usar y declarar criptomonedas. Cada término tiene una respuesta corta y una explicación más larga, y las guías enlazan aquí la primera vez que lo usan.',
  disclosures: {
    independence:
      'Nuestras relaciones de afiliados no influyen en lo que escribimos. Solo recomendamos productos y servicios que creemos útiles para nuestros lectores.',
    advice: (site) => [
      `La información de ${site} es solo para fines educativos e informativos. No es asesoría financiera, de inversión ni legal. El precio de las criptomonedas puede caer rápido y puedes perder dinero.`,
      'Revisa los detalles por tu cuenta antes de tomar una decisión de inversión. El rendimiento pasado no predice resultados futuros. Nunca inviertas más de lo que puedes permitirte perder.',
    ],
    partners:
      'Tenemos alianzas de afiliados con algunos exchanges de criptomonedas, fabricantes de billeteras físicas y proveedores de software de impuestos. Divulgamos cada alianza en el artículo donde aparece.',
    linksNote: 'Los enlaces de socios pasan por direcciones de redirección /go/[partner] y llevan los atributos rel="sponsored nofollow noopener".',
  },
  llms: {
    details: (site) =>
      `${site} es una publicación sobre criptomonedas para lectores de Canadá y de todo el mundo. Nuestras guías explican cómo comprar, guardar, proteger y declarar criptomonedas en Canadá, y qué exchanges, billeteras y herramientas de impuestos usar.`,
    areasHeading: 'Tu vida cripto, según lo que estés haciendo',
    mainPages: 'Páginas principales',
    home: 'Inicio',
    allGuides: 'Todas las guías',
    everyGuide: 'cada guía publicada',
    everyTerm: 'cada término, de la A a la Z',
    disclosures: 'divulgaciones de afiliados y avisos financieros',
    sister: 'nuestro sitio hermano dedicado solo a bitcoin',
  },
  og: {
    defaultLabel: 'Guías para lanzarte de lleno a las criptomonedas',
    guidesLabel: 'Guías',
  },
};
