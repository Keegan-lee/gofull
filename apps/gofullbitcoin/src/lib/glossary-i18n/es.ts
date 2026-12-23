import type { GlossaryTranslations } from '@gofull/blog/lib/glossary';

/** Glosario de bitcoin en español latinoamericano neutro, con tuteo. Solo bitcoin. Información general: sin precios ni rendimientos. */
export const es: GlossaryTranslations = {
  'adjusted-cost-base': {
    term: 'Costo base ajustado (ACB)',
    short: 'Lo que te costó tu bitcoin en promedio, comisiones incluidas. En Canadá se usa para calcular la ganancia o pérdida al vender, intercambiar o gastar bitcoin.',
    body: [
      'Tu costo base ajustado es el total que pagaste por todo el bitcoin que tienes, comisiones incluidas, repartido entre ese bitcoin. Cada compra nueva lo cambia. Cuando te deshaces de una parte, comparas lo que recibiste con el ACB de la cantidad que cediste.',
      'Registra cada compra, venta y gasto con la fecha, la cantidad de bitcoin, el valor en dólares y la comisión. Sin esos registros no puedes calcular tu ACB. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['costo base ajustado', 'ACB'],
  },
  'bitcoin-address': {
    term: 'Dirección de bitcoin',
    short: 'Una cadena de letras y números, o un código QR, que le indica a alguien a dónde enviarte bitcoin.',
    body: [
      'Tu billetera crea direcciones a partir de tus llaves. La mayoría de las billeteras modernas te dan una dirección nueva cada vez que recibes, lo que mantiene tu historial de pagos más privado. Las direcciones que empiezan con "bc1" son las más comunes hoy.',
      'El bitcoin enviado a una dirección equivocada no se puede recuperar, así que revisa los primeros y los últimos caracteres antes de enviar, y prueba con un monto pequeño la primera vez.',
    ],
    matches: ['dirección de bitcoin', 'direcciones de bitcoin', 'dirección bitcoin', 'dirección de recepción', 'dirección de depósito'],
  },
  'bitcoin-atm': {
    term: 'Cajero de bitcoin',
    short: 'Un quiosco que vende bitcoin por efectivo o tarjeta y lo envía a la billetera que escaneas.',
    body: [
      'Los cajeros de bitcoin son rápidos y casi no requieren preparación, pero sus precios suelen incluir un margen mucho mayor que el de un exchange. En Canadá, los operadores deben registrarse ante FINTRAC y verificar la identidad por encima de ciertos montos.',
      'Los estafadores suelen pedir que les pagues por un cajero de bitcoin. Ninguna agencia de gobierno, empresa de servicios ni banco te pedirá pagar así.',
    ],
    matches: ['cajero de bitcoin', 'cajeros de bitcoin', 'cajero bitcoin', 'cajeros bitcoin', 'cajero automático de bitcoin'],
  },
  'bitcoin-standard': {
    term: 'Estándar bitcoin',
    short: 'Medir tus ahorros y planes en bitcoin en lugar de en dólares.',
    body: [
      'Con un estándar bitcoin, piensas en el bitcoin como tu unidad de ahorro: ahorras en bitcoin, cobras en bitcoin cuando puedes y gastas desde ahí. Es una decisión personal sobre cómo guardar tu dinero, no la promesa de ningún resultado.',
      'El precio del bitcoin puede caer rápido y puedes perder dinero. Lanzarte de lleno es un compromiso que tú eliges, con riesgos que debes entender primero.',
    ],
    matches: ['estándar bitcoin', 'patrón bitcoin'],
  },
  block: {
    term: 'Bloque',
    short: 'Un lote de transacciones confirmadas que se agrega a la blockchain de Bitcoin, en promedio cada 10 minutos.',
    body: [
      'Los mineros juntan en un bloque las transacciones en espera del mempool y compiten por agregarlo a la cadena. Una vez agregado el bloque, cada transacción que contiene tiene su primera confirmación.',
      'Cada bloque apunta al anterior, y eso hace que el registro sea difícil de cambiar: reescribir un bloque viejo implicaría rehacer el trabajo de todos los bloques posteriores.',
    ],
    matches: ['bloque', 'bloques'],
  },
  'block-explorer': {
    term: 'Explorador de bloques',
    short: 'Un sitio web que te permite consultar cualquier transacción, dirección o bloque de Bitcoin.',
    body: [
      'Pega un ID de transacción en un explorador de bloques para ver si está confirmada, cuánta comisión pagó y a dónde fue el bitcoin. Los exploradores también muestran las tasas de comisión actuales.',
      'Buscar tus propias direcciones en un explorador público le dice a ese sitio qué direcciones te interesan. Usar tu propio nodo, o un explorador conectado a él, lo evita.',
    ],
    matches: ['explorador de bloques', 'exploradores de bloques'],
  },
  blockchain: {
    term: 'Blockchain (cadena de bloques)',
    short: 'El registro compartido de todas las transacciones de Bitcoin, guardado como una cadena de bloques por miles de computadoras.',
    body: [
      'Cada nodo completo guarda su propia copia de la blockchain y revisa cada bloque nuevo contra las reglas. Ninguna empresa es dueña de ella ni la edita.',
      'Como el registro es público, cualquiera puede ver los montos y las direcciones de una transacción, aunque no los nombres detrás.',
    ],
    matches: ['blockchain', 'cadena de bloques'],
  },
  'capital-gain': {
    term: 'Ganancia de capital',
    short: 'La utilidad cuando te deshaces de bitcoin por más de su costo base ajustado. La pérdida de capital es lo contrario.',
    body: [
      'En Canadá, la CRA (la agencia tributaria) en general trata el bitcoin como un bien. Cuando lo vendes, intercambias o gastas, la diferencia entre lo que recibiste y tu costo base ajustado suele ser una ganancia o pérdida de capital, y parte de la ganancia paga impuestos. Si operas como negocio, la CRA puede tratarlo como ingreso empresarial.',
      'Las pérdidas de capital pueden compensar las ganancias de capital. Las reglas cambian: revisa la guía vigente de la CRA o habla con un profesional fiscal. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['ganancia de capital', 'ganancias de capital', 'pérdida de capital', 'pérdidas de capital'],
  },
  'cold-storage': {
    term: 'Almacenamiento en frío',
    short: 'Guardar las llaves de tu bitcoin en un dispositivo que nunca se conecta a internet.',
    body: [
      'La billetera física es la forma más común de guardar bitcoin en frío. Las llaves se quedan en el dispositivo, que firma las transacciones sin exponerlas a tu teléfono o computadora.',
      'El almacenamiento en frío sirve para ahorros que no piensas gastar pronto. Para gastar, deja un saldo pequeño en una billetera caliente.',
    ],
    matches: ['almacenamiento en frío', 'cold storage'],
  },
  confirmations: {
    term: 'Confirmaciones',
    short: 'Cuántos bloques se han agregado desde que se incluyó tu transacción. Más confirmaciones significan que es más difícil revertirla.',
    body: [
      'Una transacción tiene una confirmación cuando entra en un bloque, dos cuando se agrega el siguiente bloque encima, y así. Muchos exchanges esperan cierto número de confirmaciones antes de acreditar un depósito.',
      'Una transacción sin confirmar sigue esperando en el mempool. Si su tasa de comisión es baja, puede esperar mucho cuando la red está congestionada.',
    ],
    matches: ['confirmaciones', 'transacción confirmada', 'transacción sin confirmar', 'transacciones sin confirmar'],
  },
  custodial: {
    term: 'Custodia de terceros',
    short: 'Un servicio guarda las llaves de tu bitcoin por ti, así que dependes de él para poder retirarlo.',
    body: [
      'El bitcoin en un exchange o en una app que guarda las llaves está en custodia de terceros. Es cómodo para comprar, pero la empresa controla el bitcoin. Si congela los retiros, la hackean o quiebra, podrías no recuperarlo.',
      'Mover tu bitcoin a una billetera donde tú tienes las llaves se llama autocustodia.',
    ],
    matches: ['custodia de terceros', 'custodio', 'custodios', 'custodial'],
  },
  'difficulty-adjustment': {
    term: 'Ajuste de dificultad',
    short: 'Un cambio automático, cada 2,016 bloques, que mantiene un bloque más o menos cada 10 minutos sin importar cuánta potencia de minería entre o salga.',
    body: [
      'Si los bloques se encontraron más rápido que uno cada 10 minutos en promedio, la red hace más difícil el acertijo de la minería. Si fueron más lentos, lo hace más fácil. El cambio ocurre más o menos cada dos semanas.',
      'Por eso agregar más mineros no acelera Bitcoin ni crea bitcoin más rápido.',
    ],
    matches: ['ajuste de dificultad', 'dificultad de minería'],
  },
  disposition: {
    term: 'Disposición',
    short: 'Vender, intercambiar, gastar o regalar bitcoin. En Canadá, cada una es un evento fiscal que debes registrar.',
    body: [
      'Pagar algo con bitcoin es una disposición, igual que venderlo por dólares. Cada una puede generar una ganancia o pérdida de capital, calculada a partir de tu costo base ajustado.',
      'Mover bitcoin entre tus propias billeteras no es una disposición, pero guarda un registro del movimiento. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['disposición', 'disposiciones'],
  },
  'dollar-cost-averaging': {
    term: 'Compras periódicas (DCA)',
    short: 'Comprar un monto fijo de bitcoin en dinero según un calendario, sin importar el precio.',
    body: [
      'En lugar de intentar adivinar el mejor día para comprar, compras lo mismo cada semana o cada mes. Muchos exchanges pueden hacerlo por ti con una compra recurrente.',
      'Así repartes tus compras entre muchos precios. No garantiza ganancias ni te protege de pérdidas.',
    ],
    matches: ['compras periódicas', 'compra recurrente', 'compras recurrentes', 'promedio del costo', 'DCA'],
  },
  exchange: {
    term: 'Exchange (casa de cambio)',
    short: 'Una empresa donde compras y vendes bitcoin por dinero.',
    body: [
      'Para usar un exchange abres una cuenta, verificas tu identidad y agregas dinero por transferencia bancaria u otro método. En Canadá, busca uno registrado ante FINTRAC y, cuando aplique, ante los reguladores de valores canadienses.',
      'Mientras tu bitcoin esté en el exchange, está en custodia de terceros. Mucha gente lo retira a su propia billetera después de comprar.',
    ],
    matches: ['exchange', 'exchanges', 'exchange de bitcoin'],
  },
  'fee-rate': {
    term: 'Tasa de comisión',
    short: 'Lo que pagas a los mineros para incluir una transacción, medido en sats por byte virtual (sat/vB).',
    body: [
      'Las comisiones dependen del tamaño de tu transacción en bytes, no de cuánto bitcoin envías. Cuando mucha gente envía a la vez, los mineros eligen primero las tasas de comisión más altas.',
      'La mayoría de las billeteras sugieren una tasa de comisión para una confirmación rápida, media o lenta. Si una transacción se atora, algunas billeteras te dejan subir la comisión.',
    ],
    matches: ['tasa de comisión', 'tasas de comisión', 'sats por vbyte', 'sat/vB', 'comisión de red', 'comisiones de red', 'comisión de minería', 'comisión de transacción', 'comisiones de transacción'],
  },
  fintrac: {
    term: 'FINTRAC',
    short: 'La agencia de inteligencia financiera de Canadá. Los negocios que operan con bitcoin deben registrarse ante ella como negocios de servicios monetarios.',
    body: [
      'FINTRAC (Centro de Análisis de Transacciones y Reportes Financieros de Canadá) aplica las reglas contra el lavado de dinero. Los exchanges y los operadores de cajeros de bitcoin que atienden a canadienses deben registrarse, verificar a sus clientes y reportar algunas transacciones.',
      'Antes de abrir una cuenta puedes revisar si una empresa aparece en el registro público de negocios de servicios monetarios de FINTRAC.',
    ],
    matches: ['FINTRAC'],
  },
  halving: {
    term: 'Halving',
    short: 'Cada 210,000 bloques, más o menos cada cuatro años, el bitcoin nuevo que se paga a los mineros por bloque se reduce a la mitad.',
    body: [
      'Los mineros ganan bitcoin recién creado por cada bloque, más las comisiones que contiene. El halving reduce la parte de bitcoin nuevo según un calendario fijo escrito en el código, lo que frena la creación de bitcoin hasta llegar al tope de la oferta.',
      'El calendario se conoce de antemano. No fija ni predice el precio.',
    ],
    matches: ['halving', 'halvings', 'reducción a la mitad'],
  },
  'hardware-wallet': {
    term: 'Billetera física (hardware wallet)',
    short: 'Un pequeño dispositivo que guarda tus llaves de bitcoin sin conexión y firma las transacciones en el propio dispositivo.',
    body: [
      'Conectas la billetera física a una app en tu teléfono o computadora para ver tu saldo y preparar transacciones, y confirmas cada una en la pantalla del dispositivo. Las llaves nunca salen del dispositivo.',
      'Cómprala directo al fabricante, configúrala tú mismo y anota las palabras de recuperación que te muestra. Si pierdes tus llaves o tus palabras de recuperación, puedes perder tu bitcoin.',
    ],
    matches: ['billetera física', 'billeteras físicas', 'hardware wallet', 'hardware wallets', 'billetera de hardware', 'dispositivo de firma'],
  },
  'hash-rate': {
    term: 'Tasa de hash (hashrate)',
    short: 'La potencia de cómputo total que los mineros dedican a Bitcoin. Una tasa de hash más alta hace que la red sea más difícil de atacar.',
    body: [
      'Los mineros hacen billones de intentos por segundo para encontrar un bloque válido. La tasa de hash mide cuántos intentos hace toda la red.',
      'El ajuste de dificultad mantiene estable el ritmo de los bloques cuando la tasa de hash sube o baja.',
    ],
    matches: ['tasa de hash', 'hashrate', 'hash rate'],
  },
  'hot-wallet': {
    term: 'Billetera caliente',
    short: 'Una app de billetera en un teléfono o computadora conectada a internet, buena para montos pequeños del día a día.',
    body: [
      'Las billeteras calientes son gratis y fáciles para empezar, y tú tienes las llaves. Como el dispositivo está en línea, quedan más expuestas al malware y al robo que una billetera física.',
      'Una combinación común: una billetera caliente para gastar y almacenamiento en frío para ahorrar.',
    ],
    matches: ['billetera caliente', 'billeteras calientes', 'hot wallet', 'billetera móvil', 'billeteras móviles', 'billetera de software'],
  },
  'know-your-customer': {
    term: 'Conoce a tu cliente (KYC)',
    short: 'Las verificaciones de identidad que un exchange debe hacer antes de que puedas comprar, como identificación con foto y comprobante de domicilio.',
    body: [
      'Los exchanges canadienses deben verificar quién eres según las reglas de FINTRAC. Por lo general piden una foto de tu identificación, una selfie y a veces comprobante de domicilio o del origen de tus fondos.',
      'A partir de ahí, tu identidad queda ligada al bitcoin que compras y a las direcciones a las que retiras.',
    ],
    matches: ['KYC', 'conoce a tu cliente', 'verificación de identidad'],
  },
  'lightning-network': {
    term: 'Lightning Network',
    short: 'Una red de pagos construida sobre Bitcoin para pagos rápidos y de comisiones bajas, sobre todo los pequeños.',
    body: [
      'Los pagos Lightning viajan por canales de pago entre usuarios, así que la mayoría nunca espera un bloque. Solo abrir y cerrar un canal pasa por la cadena.',
      'Muchas billeteras ya manejan Lightning por ti. Sirve para gastar y para montos pequeños; los ahorros de largo plazo suelen quedarse en la cadena, en almacenamiento en frío.',
    ],
    matches: ['Lightning Network', 'red Lightning', 'Lightning', 'billetera Lightning', 'billeteras Lightning', 'pago Lightning', 'pagos Lightning'],
  },
  'limit-order': {
    term: 'Orden límite',
    short: 'Una orden para comprar o vender bitcoin solo al precio que fijas o a uno mejor.',
    body: [
      'Una orden límite espera a que el mercado llegue a tu precio. Puede ejecutarse en parte, por completo o no ejecutarse.',
      'En muchos exchanges, las órdenes límite pagan comisiones más bajas que las órdenes de mercado.',
    ],
    matches: ['orden límite', 'órdenes límite', 'orden limitada'],
  },
  'market-order': {
    term: 'Orden de mercado',
    short: 'Una orden para comprar o vender bitcoin de inmediato al mejor precio disponible.',
    body: [
      'Una orden de mercado se ejecuta al instante, pero tomas el precio que ofrezca el libro de órdenes en ese momento. En un día agitado, puede ser peor que el precio que viste.',
      'Los botones simples de "Comprar" en muchas apps colocan órdenes de mercado y a menudo incluyen un spread además de la comisión.',
    ],
    matches: ['orden de mercado', 'órdenes de mercado'],
  },
  mempool: {
    term: 'Mempool',
    short: 'La sala de espera de las transacciones de Bitcoin que ya se enviaron pero aún no están en un bloque.',
    body: [
      'Cada nodo tiene su propio mempool. Cuando está lleno, los mineros eligen primero las transacciones con las tasas de comisión más altas y el resto espera.',
      'Los sitios de mempool muestran qué tan congestionada está la red y qué tasa de comisión necesitas para confirmar pronto.',
    ],
    matches: ['mempool'],
  },
  mining: {
    term: 'Minería',
    short: 'Usar computadoras para agregar bloques nuevos a Bitcoin, a cambio de bitcoin recién creado y comisiones de transacción.',
    body: [
      'Los mineros compiten por resolver un acertijo que requiere muchísimo cómputo. El primero en resolverlo agrega el siguiente bloque y cobra la recompensa. Eso es la prueba de trabajo.',
      'La minería es lo que asegura el registro de transacciones. No necesitas minar para comprar, guardar o usar bitcoin.',
    ],
    matches: ['minería', 'minero', 'mineros'],
  },
  multisig: {
    term: 'Multifirma (multisig)',
    short: 'Una billetera que necesita más de una llave para gastar, por ejemplo dos de tres llaves.',
    body: [
      'Con una multifirma 2 de 3, podrías guardar tres billeteras físicas en lugares distintos. Perder una llave, o que te la roben, no hace que pierdas ni expongas el bitcoin.',
      'La multifirma requiere más configuración y registros más cuidadosos, incluido un respaldo de los datos de la billetera, no solo de las palabras de recuperación.',
    ],
    matches: ['multifirma', 'multisig', 'multi-firma'],
  },
  node: {
    term: 'Nodo',
    short: 'Una computadora que corre el software de Bitcoin, guarda una copia de la blockchain y revisa cada transacción contra las reglas.',
    body: [
      'Un nodo completo lo verifica todo por sí mismo, así que no tiene que confiar en nadie sobre tu saldo ni sobre las reglas. Conectar tu billetera a tu propio nodo también mantiene tus direcciones a salvo de servidores de terceros.',
      'Tener un nodo es opcional. Mucha gente empieza sin uno y lo agrega después.',
    ],
    matches: ['nodo', 'nodos', 'nodo completo', 'nodos completos'],
  },
  'on-chain': {
    term: 'En cadena (on-chain)',
    short: 'Una transacción registrada directamente en la blockchain de Bitcoin, a diferencia de una en Lightning o dentro de un exchange.',
    body: [
      'Las transacciones en cadena son definitivas una vez que tienen suficientes confirmaciones, y pagan una comisión según la tasa de comisión.',
      'Los movimientos dentro de una cuenta de exchange son solo registros en su base de datos hasta que retiras en cadena.',
    ],
    matches: ['en cadena', 'on-chain', 'onchain'],
  },
  passphrase: {
    term: 'Frase de contraseña (passphrase)',
    short: 'Una palabra o frase opcional que se agrega a tus palabras de recuperación y abre una billetera distinta.',
    body: [
      'Con una passphrase, alguien que encuentre tus palabras de recuperación aún no puede llegar a tu bitcoin sin ella. Cada passphrase distinta abre una billetera distinta.',
      'Si olvidas la passphrase, las palabras de recuperación solas no restaurarán esa billetera. Respáldala por separado de las palabras.',
    ],
    matches: ['passphrase', 'frase de contraseña', 'palabra 25'],
  },
  'private-key': {
    term: 'Llave privada',
    short: 'El secreto que permite gastar bitcoin. Quien la tiene controla el bitcoin.',
    body: [
      'Tu billetera crea las llaves privadas a partir de tus palabras de recuperación y las usa para firmar transacciones. Casi nunca ves una llave; en su lugar respaldas las palabras de recuperación.',
      'Nunca escribas tus palabras de recuperación ni tus llaves en un sitio web, ni las compartas con nadie. Si pierdes tus llaves o tus palabras de recuperación, puedes perder tu bitcoin.',
    ],
    matches: ['llave privada', 'llaves privadas', 'clave privada', 'claves privadas'],
  },
  'proof-of-work': {
    term: 'Prueba de trabajo',
    short: 'La forma en que Bitcoin se pone de acuerdo sobre el siguiente bloque: los mineros gastan energía de cómputo real, y gana la cadena con más trabajo.',
    body: [
      'Como cada bloque cuesta energía, cambiar bloques pasados implicaría rehacer todo ese trabajo más rápido que el resto de la red. Eso hace muy caro atacar el registro.',
      'La prueba de trabajo también decide quién agrega cada bloque sin que nadie elija.',
    ],
    matches: ['prueba de trabajo', 'proof of work'],
  },
  psbt: {
    term: 'PSBT',
    short: 'Una transacción de bitcoin parcialmente firmada: un archivo estándar que permite que una app prepare una transacción y otro dispositivo la firme.',
    body: [
      'Las PSBT son la forma en que muchas apps de billetera trabajan con billeteras físicas y multifirma. La app prepara la transacción, el dispositivo la firma y la app la envía.',
      'Puedes pasar una PSBT por cable, código QR o tarjeta de memoria, así que un dispositivo de firma nunca necesita tocar internet.',
    ],
    matches: ['PSBT', 'PSBTs', 'transacción de bitcoin parcialmente firmada'],
  },
  'public-key': {
    term: 'Llave pública',
    short: 'La mitad que puedes compartir de un par de llaves. Tu billetera la usa para crear las direcciones donde te pagan.',
    body: [
      'Una llave pública se deriva de una llave privada, pero la privada no se puede deducir a partir de ella. Las direcciones son una forma abreviada de las llaves públicas.',
      'Compartir una dirección es seguro. Muestra el bitcoin que se envió a ella, pero no sirve para gastar.',
    ],
    matches: ['llave pública', 'llaves públicas', 'clave pública', 'claves públicas'],
  },
  'recovery-words': {
    term: 'Palabras de recuperación',
    short: 'Una lista de 12 o 24 palabras que puede restaurar tu billetera y el bitcoin que contiene en cualquier dispositivo compatible. También se llama frase semilla.',
    body: [
      'Tu billetera muestra las palabras una sola vez, al configurarla. Anótalas en orden, en papel o metal, y guárdalas en un lugar seguro y privado. Cualquiera que las vea puede llevarse tu bitcoin.',
      'Nunca les tomes foto, no las guardes en la nube ni las escribas en un sitio web. Si pierdes tus llaves o tus palabras de recuperación, puedes perder tu bitcoin.',
    ],
    matches: ['palabras de recuperación', 'frase semilla', 'frases semilla', 'frase de recuperación', 'frases de recuperación', 'palabras semilla', 'seed phrase'],
  },
  sats: {
    term: 'Sats',
    short: 'La unidad más pequeña de bitcoin. Un bitcoin son 100,000,000 de sats.',
    body: [
      'Los sats, abreviatura de satoshis, llevan el nombre de Satoshi Nakamoto, el creador de Bitcoin. Poner precios en sats hace que los montos pequeños se lean más fácil: 50,000 sats en lugar de 0.0005 bitcoin.',
      'No necesitas comprar un bitcoin entero. La mayoría compra en dinero y recibe sats.',
    ],
    matches: ['sats', 'satoshi', 'satoshis'],
  },
  'self-custody': {
    term: 'Autocustodia',
    short: 'Guardar las llaves de tu propio bitcoin en una billetera que tú controlas, en lugar de dejarlo con una empresa.',
    body: [
      'Con autocustodia, nadie puede congelar ni perder tu bitcoin por ti. También cargas con la responsabilidad: no hay soporte que restablezca una llave perdida.',
      'Empieza con un monto pequeño, practica restaurar tu billetera desde las palabras de recuperación y luego mueve más. Si pierdes tus llaves o tus palabras de recuperación, puedes perder tu bitcoin.',
    ],
    matches: ['autocustodia', 'auto custodia', 'no custodial'],
  },
  spread: {
    term: 'Spread (diferencial)',
    short: 'La diferencia entre el precio que pagas por comprar bitcoin y el que obtendrías al venderlo en el mismo momento.',
    body: [
      'Algunas apps anuncian comisiones bajas o nulas, pero meten su cobro en el spread. Compara el precio que te ofrecen con el precio de mercado para ver el costo real.',
      'Un spread amplio te cuesta al entrar y otra vez al salir.',
    ],
    matches: ['spread', 'spreads', 'diferencial'],
  },
  'stacking-sats': {
    term: 'Acumular sats (stacking)',
    short: 'Sumar a tu bitcoin de forma constante con el tiempo, a menudo con compras pequeñas y regulares.',
    body: [
      'Acumular suele significar hacer compras periódicas, recibir sats de vuelta en tus compras o cobrar parte de tu sueldo en bitcoin. Los montos pueden ser pequeños.',
      'Acumular es un hábito, no una estrategia que garantice un rendimiento.',
    ],
    matches: ['acumular sats', 'acumulando sats', 'stacking'],
  },
  'supply-cap': {
    term: 'Tope de oferta',
    short: 'El límite fijo en el código de Bitcoin: existirán poco menos de 21 millones de bitcoins.',
    body: [
      'El bitcoin nuevo solo entra en circulación como recompensa de minería, y el calendario de halvings reduce esas recompensas con el tiempo hasta que se detienen.',
      'Cambiar el tope requeriría que casi todos los que corren el software de Bitcoin estuvieran de acuerdo, por eso se considera fijo.',
    ],
    matches: ['tope de oferta', '21 millones', 'oferta fija'],
  },
  'transaction-id': {
    term: 'ID de transacción (TXID)',
    short: 'Un código único para cada transacción de Bitcoin que puedes consultar en un explorador de bloques.',
    body: [
      'Los exchanges y las billeteras muestran un TXID después de enviar. Los equipos de soporte suelen pedirlo cuando un depósito no ha llegado.',
      'Cualquiera con el TXID puede ver los montos y las direcciones involucradas, así que compártelo solo con quien lo necesite.',
    ],
    matches: ['ID de transacción', 'IDs de transacción', 'TXID', 'TXIDs'],
  },
  utxo: {
    term: 'UTXO',
    short: 'Una salida de transacción no gastada: una pieza separada de bitcoin que tiene tu billetera, como un billete en la cartera.',
    body: [
      'Cada vez que recibes bitcoin obtienes un UTXO nuevo. Cuando gastas, tu billetera combina UTXO y te devuelve el cambio como uno nuevo.',
      'Muchos UTXO pequeños cuestan más comisiones al gastarlos después. El control de monedas te deja elegir cuáles gastar, lo que también ayuda a tu privacidad.',
    ],
    matches: ['UTXO', 'UTXOs', 'salida no gastada', 'salidas no gastadas', 'control de monedas'],
  },
  'extended-public-key': {
    term: 'Llave pública extendida (xpub)',
    short: 'Una llave que permite a una billetera ver cada dirección y saldo de una cuenta, pero no gastar.',
    body: [
      'Las billeteras de solo lectura y las configuraciones multifirma usan una xpub (también mostrada como ypub o zpub) para seguir tu bitcoin sin tener las llaves privadas.',
      'No puede gastar, pero revela todo tu historial y tus direcciones futuras. Trátala como información privada.',
    ],
    matches: ['xpub', 'xpubs', 'zpub', 'llave pública extendida', 'llaves públicas extendidas', 'clave pública extendida'],
  },
  'white-paper': {
    term: 'White paper de Bitcoin',
    short: 'El documento de nueve páginas, publicado por Satoshi Nakamoto en 2008, que describió Bitcoin por primera vez.',
    body: [
      'Su título es "Bitcoin: A Peer-to-Peer Electronic Cash System" (un sistema de efectivo electrónico entre pares). Explica cómo la prueba de trabajo permite que desconocidos se pongan de acuerdo en un solo registro de pagos sin un banco en medio.',
      'Es corto y fácil de leer, y una buena primera fuente original.',
    ],
    matches: ['white paper', 'whitepaper', 'white paper de Bitcoin', 'documento técnico'],
  },
  bitcoin: {
    term: 'Bitcoin',
    short: 'Un dinero digital con una oferta fija de poco menos de 21 millones de monedas, operado por una red pública que ninguna empresa ni gobierno controla.',
    body: [
      'Bitcoin con B mayúscula suele referirse a la red y sus reglas; bitcoin con b minúscula, o BTC, a las monedas. Cualquiera puede enviarlo, recibirlo o guardarlo con una billetera, y cualquiera puede revisar el registro de cada pago.',
      'Quien tiene las llaves privadas controla las monedas, así que una llave perdida o un pago a un estafador por lo general no se puede deshacer. El precio puede caer rápido y puedes perder dinero.',
    ],
    matches: ['bitcoin', 'BTC'],
  },
  'bitcoin-wallet': {
    term: 'Billetera de bitcoin',
    short: 'Una app o un dispositivo que guarda las llaves de tu bitcoin y te permite recibir, enviar y ver tu saldo.',
    body: [
      'La billetera no guarda las monedas; esas siguen en la blockchain. Guarda las llaves que demuestran que son tuyas. Una billetera caliente corre en tu teléfono o computadora; una física, en un dispositivo aparte.',
      'Al crear una billetera te muestra palabras de recuperación. Anótalas sin conexión y mantenlas en privado: cualquiera que las vea puede llevarse tu bitcoin.',
    ],
    matches: ['billetera de bitcoin', 'billeteras de bitcoin', 'billetera bitcoin', 'app de billetera', 'apps de billetera'],
  },
  'satoshi-nakamoto': {
    term: 'Satoshi Nakamoto',
    short: 'La persona o el grupo bajo seudónimo que escribió el white paper de Bitcoin en 2008 y lanzó la red en 2009.',
    body: [
      'Satoshi trabajó en Bitcoin con los primeros desarrolladores por correo y en foros, y se retiró en 2011. Nadie ha demostrado quién es Satoshi.',
      'La unidad más pequeña de bitcoin, el satoshi o sat, lleva su nombre.',
    ],
    matches: ['Satoshi Nakamoto', 'Nakamoto'],
  },
  'genesis-block': {
    term: 'Bloque génesis',
    short: 'El primer bloque de la blockchain de Bitcoin, minado por Satoshi Nakamoto el 3 de enero de 2009.',
    body: [
      'Incluye un titular de periódico de ese día sobre un segundo rescate bancario en Gran Bretaña, que muchos leen como un comentario sobre por qué se creó Bitcoin.',
      'Cada bloque posterior se enlaza hasta él. Su recompensa de 50 bitcoins nunca se podrá gastar.',
    ],
    matches: ['bloque génesis', 'bloque cero', 'bloque 0'],
  },
  'block-reward': {
    term: 'Recompensa de bloque',
    short: 'El bitcoin nuevo, más las comisiones, que cobra un minero por agregar un bloque válido. La parte de monedas nuevas se reduce a la mitad cada 210,000 bloques.',
    body: [
      'Las monedas nuevas, llamadas subsidio, empezaron en 50 bitcoins por bloque. Después del halving de 2024 son 3.125 bitcoins. Así entra en circulación cada bitcoin.',
      'A medida que el subsidio se reduce, las comisiones de transacción deberían pagar una parte creciente del ingreso de los mineros.',
    ],
    matches: ['recompensa de bloque', 'recompensas de bloque', 'subsidio de bloque'],
  },
  'spot-bitcoin-etf': {
    term: 'ETF spot de bitcoin',
    short: 'Un fondo que tiene bitcoin y cotiza en bolsa, para que sigas el precio del bitcoin desde una cuenta de corretaje.',
    body: [
      'Canadá listó algunos de los primeros ETF spot de bitcoin en 2021; Estados Unidos lo hizo en 2024. En Canadá pueden ir en cuentas registradas como una TFSA o una RRSP.',
      'Nunca tienes las llaves, así que no puedes retirar el bitcoin ni gastarlo. Pagas una comisión anual de administración, y el custodio del fondo guarda las monedas.',
    ],
    matches: ['ETF spot de bitcoin', 'ETF de bitcoin', 'ETF bitcoin', 'ETF spot', 'ETF', 'ETFs'],
  },
  hodl: {
    term: 'HODL',
    short: 'Jerga de bitcoin para aguantar las subidas y bajadas en lugar de vender. Nació como un error de escritura de "hold" en un foro en 2013.',
    body: [
      'Hoy se lee como "hold on for dear life" (aguanta como puedas). Describe un enfoque de largo plazo: seguir acumulando, tener tus propias llaves e ignorar el precio del día.',
      'Aguantar no elimina el riesgo. El precio puede seguir bajo durante años.',
    ],
    matches: ['HODL', 'hodlear', 'hodler', 'hodlers'],
  },
  'fiat-money': {
    term: 'Dinero fiat',
    short: 'El dinero emitido por un gobierno, como el dólar canadiense, cuyo valor depende de la ley y la confianza y no de una materia prima.',
    body: [
      'Los bancos centrales pueden crear más dinero fiat, lo que tiende a reducir lo que compra cada unidad con el tiempo. Los bitcoiners suelen decir "fiat" simplemente para hablar del dinero común.',
      'Una rampa de entrada convierte dinero fiat en bitcoin; una rampa de salida convierte bitcoin de vuelta en fiat.',
    ],
    matches: ['fiat', 'dinero fiat', 'moneda fiat', 'monedas fiat', 'rampa de entrada', 'rampa de salida'],
  },
  inflation: {
    term: 'Inflación',
    short: 'Un aumento general de precios, que significa que cada dólar compra menos con el tiempo.',
    body: [
      'En Canadá, la inflación se mide con el Índice de Precios al Consumidor. Muchos bitcoiners también usan la palabra para el crecimiento de la oferta de dinero, que ven como la causa.',
      'La oferta nueva de bitcoin baja con cada halving, por eso algunas personas lo guardan como ahorro. Su precio en dólares igual oscila mucho.',
    ],
    matches: ['inflación', 'inflación monetaria', 'devaluación', 'impresión de dinero'],
  },
  'sound-money': {
    term: 'Dinero sano',
    short: 'Dinero cuya oferta no se puede ampliar a voluntad, así que conserva su valor por periodos largos.',
    body: [
      'El oro era el ejemplo clásico. Los bitcoiners sostienen que el bitcoin es dinero sano porque su tope de oferta y su calendario de emisión están en el código y cada nodo los verifica.',
      'La idea trata de la oferta, no del precio a corto plazo. El precio del bitcoin en dólares sigue siendo volátil.',
    ],
    matches: ['dinero sano', 'dinero duro'],
  },
  segwit: {
    term: 'SegWit',
    short: 'Segregated Witness (testigo segregado): una actualización de 2017 que hizo espacio para más transacciones por bloque y bajó las comisiones de las direcciones modernas.',
    body: [
      'Las direcciones SegWit nativas empiezan con "bc1q". Enviar desde ellas cuesta menos que desde direcciones viejas que empiezan con "1" o "3".',
      'SegWit también corrigió un error que bloqueaba Lightning Network, lo que hizo posible Lightning.',
    ],
    matches: ['SegWit', 'testigo segregado', 'SegWit nativo'],
  },
  taproot: {
    term: 'Taproot',
    short: 'Una actualización de 2021 que hizo más baratas y privadas las condiciones de gasto complejas, como la multifirma.',
    body: [
      'Las direcciones Taproot empiezan con "bc1p". Una multifirma u otra billetera compleja que usa Taproot puede verse en la cadena como un pago común de una sola llave.',
      'Se activó como soft fork, así que las billeteras viejas siguieron funcionando.',
    ],
    matches: ['Taproot'],
  },
  'bitcoin-improvement-proposal': {
    term: 'Propuesta de mejora de Bitcoin (BIP)',
    short: 'Un documento de diseño público que propone un cambio o un estándar para Bitcoin.',
    body: [
      'Algunos BIP cambian el protocolo; otros fijan estándares comunes. El BIP39, por ejemplo, define la lista de palabras de recuperación que usan la mayoría de las billeteras.',
      'Un BIP solo pasa a ser parte de Bitcoin si los operadores de nodos eligen correr software que lo siga.',
    ],
    matches: ['BIP', 'BIPs', 'BIP39', 'propuesta de mejora de Bitcoin', 'propuestas de mejora de Bitcoin'],
  },
  'soft-fork': {
    term: 'Soft fork y hard fork',
    short: 'Formas de cambiar las reglas de Bitcoin. Un soft fork las endurece para que los nodos viejos sigan el paso; un hard fork las relaja y separa a los nodos que no se actualizan.',
    body: [
      'Actualizaciones de Bitcoin como SegWit y Taproot fueron soft forks. Un hard fork crea una cadena separada para quien adopte las reglas nuevas.',
      'Si alguien te ofrece "monedas gratis" de un fork, no escribas tus palabras de recuperación en una app desconocida para reclamarlas.',
    ],
    matches: ['soft fork', 'soft forks', 'hard fork', 'hard forks', 'división de la cadena'],
  },
  'replace-by-fee': {
    term: 'Reemplazo por comisión (RBF)',
    short: 'Volver a enviar una transacción sin confirmar con una comisión más alta para que los mineros la tomen antes.',
    body: [
      'Si un pago se atora en el mempool, una billetera compatible con RBF te deja subir la comisión. La versión nueva reemplaza a la vieja.',
      'Como un pago sin confirmar se puede reemplazar, espera las confirmaciones antes de dar por final un pago grande.',
    ],
    matches: ['reemplazo por comisión', 'RBF', 'subir la comisión', 'replace-by-fee'],
  },
  'child-pays-for-parent': {
    term: 'El hijo paga por el padre (CPFP)',
    short: 'Acelerar una transacción atorada gastando su salida en una transacción nueva con comisión alta, para que los mineros confirmen las dos juntas.',
    body: [
      'Quien recibe también puede usarlo, porque controla la salida nueva. Los mineros miran la comisión combinada del par.',
      'Cuesta más que el reemplazo por comisión, pero funciona cuando no puedes cambiar la transacción original.',
    ],
    matches: ['el hijo paga por el padre', 'CPFP', 'child pays for parent'],
  },
  'double-spend': {
    term: 'Doble gasto',
    short: 'Gastar el mismo bitcoin dos veces. La prueba de trabajo y las confirmaciones lo hacen inviable una vez que un pago queda enterrado bajo bloques.',
    body: [
      'Antes de Bitcoin, el dinero digital necesitaba una empresa de confianza para evitar el doble gasto. Bitcoin lo resuelve con un registro público que los mineros extienden y los nodos verifican.',
      'Un pago sin confirmar aún se puede reemplazar, por eso los comercios esperan confirmaciones en montos grandes.',
    ],
    matches: ['doble gasto', 'dobles gastos'],
  },
  'fifty-one-percent-attack': {
    term: 'Ataque del 51 %',
    short: 'Un ataque en el que alguien controla la mayor parte de la potencia de minería y la usa para reescribir bloques recientes o bloquear transacciones.',
    body: [
      'Con la mayoría de la tasa de hash, un atacante podría revertir sus propios pagos recientes. No podría llevarse el bitcoin de otras personas ni cambiar el tope de oferta.',
      'La tasa de hash de Bitcoin hace que esto sea carísimo. Esperar más confirmaciones protege todavía más los pagos grandes.',
    ],
    matches: ['ataque del 51 %', 'ataque del 51%', 'ataque de mayoría'],
  },
  'change-address': {
    term: 'Dirección de cambio',
    short: 'Una dirección de tu propia billetera que recibe lo que sobra cuando gastas parte de un UTXO.',
    body: [
      'Si tienes un UTXO de 0.1 bitcoin y pagas 0.02, la transacción envía 0.02 a quien recibe y el resto, menos la comisión, a una dirección de cambio nueva que tú controlas.',
      'Las billeteras lo hacen automáticamente. Si restauras una billetera en una app que no ve las direcciones de cambio, el saldo puede verse mal.',
    ],
    matches: ['dirección de cambio', 'direcciones de cambio', 'salida de cambio'],
  },
  'address-reuse': {
    term: 'Reutilización de direcciones',
    short: 'Recibir más de un pago en la misma dirección de bitcoin, lo que vincula tus pagos públicamente.',
    body: [
      'Cualquiera que conozca un pago puede ver tus otros pagos y tu saldo en un explorador de bloques. Las billeteras modernas te dan una dirección nueva cada vez.',
      'Usa una dirección nueva para cada pago que recibas, sobre todo de exchanges o de personas que saben quién eres.',
    ],
    matches: ['reutilización de direcciones', 'reutilizar direcciones', 'dirección reutilizada', 'direcciones reutilizadas'],
  },
  'watch-only-wallet': {
    term: 'Billetera de solo lectura',
    short: 'Una billetera que muestra tu saldo y crea direcciones de recepción pero no tiene llaves privadas, así que no puede gastar.',
    body: [
      'La cargas con tu llave pública extendida. Es práctica en un teléfono para revisar tu almacenamiento en frío o preparar transacciones que firmará una billetera física.',
      'Aun así revela todo tu historial, así que mantenla en privado.',
    ],
    matches: ['billetera de solo lectura', 'billeteras de solo lectura', 'solo lectura', 'watch-only'],
  },
  'air-gapped': {
    term: 'Aislado (air-gapped)',
    short: 'Un dispositivo de firma que nunca se conecta a una computadora ni a internet, y pasa las transacciones por código QR o tarjeta de memoria.',
    body: [
      'Mantener el dispositivo fuera de toda red reduce las formas en que el malware puede llegar a tus llaves. Las transacciones sin firmar y firmadas viajan como PSBT.',
      'Suma pasos a cada gasto, así que sirve más para ahorros de largo plazo que para el uso diario.',
    ],
    matches: ['air-gapped', 'aislado de la red', 'aislamiento físico'],
  },
  'metal-backup': {
    term: 'Respaldo en metal',
    short: 'Palabras de recuperación estampadas o grabadas en acero o titanio para que sobrevivan al fuego y al agua.',
    body: [
      'El papel se quema, se borra y se moja. Una placa de metal mantiene legibles tus palabras de recuperación durante décadas.',
      'Guárdala en un lugar seguro y privado. Cualquiera que la encuentre puede llevarse tu bitcoin, a menos que también uses una passphrase.',
    ],
    matches: ['respaldo en metal', 'respaldos en metal', 'placa de metal', 'placa de acero'],
  },
  'collaborative-custody': {
    term: 'Custodia colaborativa',
    short: 'Una multifirma en la que tú tienes la mayoría de las llaves y una empresa tiene una, así que puede ayudarte a recuperar pero no gastar sola.',
    body: [
      'Una configuración común es 2 de 3: tú guardas dos llaves y la empresa una. Puedes gastar sin la empresa, y si pierdes una llave, ella puede firmar junto con tu otra llave.',
      'Pagas una comisión por el servicio. Revisa cómo recuperarías tu bitcoin si la empresa cerrara.',
    ],
    matches: ['custodia colaborativa', 'custodia asistida'],
  },
  'inheritance-plan': {
    term: 'Plan de herencia de bitcoin',
    short: 'Pasos escritos y acuerdos que permiten a tus herederos encontrar y recuperar tu bitcoin si mueres o no puedes actuar.',
    body: [
      'Sin un plan, el bitcoin en autocustodia puede perderse para siempre. Tus herederos necesitan saber qué tienes, dónde están las llaves o las palabras de recuperación y cómo usarlas, sin que nadie pueda llevárselo antes de tiempo.',
      'La multifirma, la custodia colaborativa y una carta junto a tu testamento son partes comunes de un plan. Habla con un abogado especializado en sucesiones.',
    ],
    matches: ['plan de herencia', 'planes de herencia', 'planificación de herencia', 'herencia de bitcoin'],
  },
  'proof-of-reserves': {
    term: 'Prueba de reservas',
    short: 'Una revisión que muestra que un exchange tiene suficiente bitcoin para cubrir los saldos de sus clientes.',
    body: [
      'Los exchanges publican sus direcciones o una prueba firmada, a veces con el informe de un auditor, para que los clientes confirmen que su saldo está incluido.',
      'Es una foto de un momento y puede no mostrar las deudas de la empresa. Retirar a una billetera que controlas resuelve la duda.',
    ],
    matches: ['prueba de reservas', 'pruebas de reservas', 'proof of reserves'],
  },
  'lightning-invoice': {
    term: 'Factura Lightning',
    short: 'Una solicitud de pago, por lo general un código QR que empieza con "lnbc", que le dice a una billetera Lightning cuánto pagar y a quién.',
    body: [
      'La mayoría de las facturas son por un monto fijo, sirven una sola vez y vencen pronto. Una dirección Lightning se parece a un correo electrónico y puede recibir pagos una y otra vez.',
      'Una dirección de bitcoin en cadena y una factura Lightning son cosas distintas. Revisa cuál acepta quien te envía.',
    ],
    matches: ['factura Lightning', 'facturas Lightning', 'BOLT11', 'dirección Lightning', 'direcciones Lightning'],
  },
  'payment-channel': {
    term: 'Canal de pago',
    short: 'Un saldo compartido entre dos nodos Lightning, abierto con una transacción en cadena, que les permite pagarse al instante fuera de la cadena.',
    body: [
      'Los canales se enlazan en una red, así que puedes pagar a gente con la que no tienes canal. Cada canal tiene una capacidad: solo puedes enviar lo que está de tu lado y recibir lo que está del otro, la liquidez entrante.',
      'Abrir y cerrar un canal son transacciones en cadena con comisiones normales. Muchas billeteras manejan los canales por ti.',
    ],
    matches: ['canal de pago', 'canales de pago', 'canal Lightning', 'canales Lightning', 'liquidez entrante'],
  },
  asic: {
    term: 'Minero ASIC',
    short: 'Una computadora hecha solo para el hashing de la prueba de trabajo de Bitcoin, mucho más rápida que cualquier chip de uso general.',
    body: [
      'ASIC significa circuito integrado de aplicación específica. Toda la minería seria de Bitcoin los usa. Son ruidosos, calientes y consumen mucha electricidad.',
      'Que uno se pague solo depende del costo de la electricidad, del precio del bitcoin y de la dificultad de la red. Desconfía de los contratos de minería que prometen rendimientos fijos.',
    ],
    matches: ['ASIC', 'ASICs', 'minero ASIC', 'mineros ASIC'],
  },
  'mining-pool': {
    term: 'Pool de minería',
    short: 'Un grupo de mineros que juntan su tasa de hash y comparten las recompensas, para pagos más pequeños pero más constantes.',
    body: [
      'Un minero pequeño solo podría esperar años para encontrar un bloque. En un pool, a cada miembro se le paga en proporción al trabajo que aporta.',
      'Los pools coordinan qué transacciones entran en los bloques, así que el reparto de la tasa de hash entre pools importa para la resistencia de Bitcoin a la censura.',
    ],
    matches: ['pool de minería', 'pools de minería'],
  },
  coinjoin: {
    term: 'CoinJoin',
    short: 'Una transacción en la que varias personas combinan sus pagos para que sea más difícil saber qué entrada pagó qué salida.',
    body: [
      'CoinJoin mejora la privacidad en una blockchain pública. Cada participante conserva el control de sus propias llaves todo el tiempo.',
      'Algunos exchanges pueden cuestionar o rechazar depósitos que vienen de un CoinJoin. Conoce las reglas de tu plataforma y la ley local.',
    ],
    matches: ['CoinJoin', 'coinjoins', 'coin join'],
  },
  dust: {
    term: 'Polvo (dust)',
    short: 'Una cantidad de bitcoin tan pequeña que la comisión para gastarla costaría más de lo que vale.',
    body: [
      'El polvo se acumula con pagos pequeños y cambio. Gastarlo junto con otras monedas también puede vincular tus direcciones.',
      'Los depósitos mínimos inesperados pueden ser un "ataque de polvo" para rastrearte. El control de monedas te deja dejarlos sin gastar.',
    ],
    matches: ['polvo', 'límite de polvo', 'ataque de polvo', 'ataques de polvo', 'dust'],
  },
  'superficial-loss': {
    term: 'Pérdida superficial',
    short: 'Una regla fiscal canadiense que no permite deducir una pérdida de capital si vuelves a comprar bitcoin dentro de los 30 días antes o después de venderlo con pérdida.',
    body: [
      'Si tú, o alguien afiliado a ti, compra bitcoin dentro de esa ventana de 61 días y lo sigue teniendo al final, no puedes deducir la pérdida en ese momento. Se suma al costo base ajustado del bitcoin que volviste a comprar.',
      'Planea tus ventas con fines fiscales teniendo en cuenta esta regla. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['pérdida superficial', 'pérdidas superficiales', 'regla de pérdida superficial'],
  },
  volatility: {
    term: 'Volatilidad',
    short: 'Cuánto y qué tan rápido se mueve un precio. El precio del bitcoin en dólares a menudo ha subido o bajado mucho en poco tiempo.',
    body: [
      'El bitcoin ha tenido varias caídas de más de la mitad de su valor y largos periodos por debajo de su máximo anterior. Su volatilidad ha tendido a bajar a medida que el mercado ha crecido, pero todavía hay movimientos grandes.',
      'Comprar montos pequeños con el tiempo y poner solo lo que puedes permitirte perder te ayudan a aguantarlos.',
    ],
    matches: ['volatilidad', 'volátil', 'volátiles'],
  },
  'market-cap': {
    term: 'Capitalización de mercado',
    short: 'El precio de un bitcoin multiplicado por la cantidad de bitcoins en circulación.',
    body: [
      'Da una idea aproximada del valor total de la red. Algunas monedas contadas se perdieron para siempre, así que la cifra real es menor.',
      'La capitalización no es dinero que haya entrado. Se mueve con el último precio negociado.',
    ],
    matches: ['capitalización de mercado', 'capitalización', 'market cap'],
  },
  phishing: {
    term: 'Phishing',
    short: 'Correos, mensajes, anuncios y sitios falsos que se hacen pasar por una empresa real para robar tu acceso, tus palabras de recuperación o tu bitcoin.',
    body: [
      'Un truco común es un mensaje que dice que tu billetera o cuenta necesita una acción urgente, con un enlace a una copia del sitio real. También son comunes las apps de billetera falsas y las cuentas de soporte falsas en redes sociales.',
      'Ninguna empresa real te pedirá nunca tus palabras de recuperación. Escribe las direcciones tú mismo o usa favoritos, y descarga apps solo desde el sitio del fabricante.',
    ],
    matches: ['phishing', 'sitio de phishing', 'sitios de phishing', 'enlace de phishing', 'enlaces de phishing', 'suplantación'],
  },
  'two-factor-authentication': {
    term: 'Autenticación de dos factores (2FA)',
    short: 'Una segunda verificación al iniciar sesión, como un código de una app o una llave de seguridad física, además de tu contraseña.',
    body: [
      'Actívala en cada exchange y cada cuenta de correo. Una app de autenticación o una llave de seguridad física es mucho más segura que los códigos por SMS, que se pueden robar con un SIM swap.',
      'Guarda tus códigos de respaldo de 2FA sin conexión. Si pierdes el teléfono sin ellos, puedes quedarte fuera.',
    ],
    matches: ['autenticación de dos factores', 'verificación en dos pasos', '2FA', 'app de autenticación', 'llave de seguridad', 'llaves de seguridad'],
  },
  'sim-swap': {
    term: 'SIM swap (duplicado de SIM)',
    short: 'Una estafa en la que alguien convence a tu compañía telefónica de pasar tu número a su tarjeta SIM, para recibir tus mensajes y llamadas.',
    body: [
      'Con tu número pueden restablecer contraseñas y recibir los códigos de acceso por SMS, y luego vaciar tus cuentas en exchanges.',
      'Pide a tu compañía un PIN de portabilidad o un bloqueo de cuenta, y usa una app de autenticación o una llave de seguridad en lugar de códigos por SMS.',
    ],
    matches: ['SIM swap', 'SIM swapping', 'duplicado de SIM', 'cambio de SIM'],
  },
  'peer-to-peer': {
    term: 'Entre pares (P2P)',
    short: 'Directo entre personas, sin una empresa en medio. Bitcoin mismo es una red entre pares.',
    body: [
      'Los nodos comparten transacciones y bloques entre sí directamente. Las plataformas de intercambio P2P conectan a compradores y vendedores de bitcoin, a menudo con un depósito en garantía que retiene las monedas hasta que se confirma el pago.',
      'Los intercambios P2P tienen riesgo de fraude, como transferencias bancarias revertidas. Usa plataformas con depósito en garantía y calificaciones de reputación, y reúnete solo en lugares públicos.',
    ],
    matches: ['entre pares', 'peer-to-peer', 'P2P'],
  },
  ordinals: {
    term: 'Ordinals e inscripciones',
    short: 'Una forma de numerar sats individuales y adjuntarles datos, como imágenes o texto, en la blockchain de Bitcoin.',
    body: [
      'Las inscripciones guardan sus datos en transacciones, así que compiten por espacio en los bloques y han subido las comisiones en momentos de mucha actividad. Algunos bitcoiners las celebran; otros las ven como spam.',
      'Si tu billetera tiene sats inscritos, gastarlos como bitcoin normal puede hacer que la inscripción se vaya con ellos. La mayoría de los ahorradores pueden ignorar los ordinals.',
    ],
    matches: ['ordinals', 'inscripción', 'inscripciones', 'sats inscritos'],
  },
};
