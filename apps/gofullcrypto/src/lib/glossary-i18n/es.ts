import type { GlossaryTranslations } from '@gofull/blog/lib/glossary';

/** Glosario cripto en español latinoamericano neutro, con tuteo. Información general: sin precios ni rendimientos. */
export const es: GlossaryTranslations = {
  'adjusted-cost-base': {
    term: 'Costo base ajustado (ACB)',
    short: 'Lo que pagaste en promedio por cada criptoactivo, comisiones incluidas. En Canadá se usa para calcular la ganancia o pérdida al vender, intercambiar o gastar.',
    body: [
      'Llevas un ACB distinto para cada activo: uno para tu bitcoin, otro para tu ether, y así. Cada compra lo cambia. Cuando te deshaces de una parte, comparas lo que recibiste con el ACB de la cantidad que cediste.',
      'Registra cada compra, venta, intercambio y gasto con la fecha, la cantidad, el valor en dólares y la comisión. Cambiar una moneda por otra cuenta como disposición de la primera. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['costo base ajustado', 'ACB'],
  },
  airdrop: {
    term: 'Airdrop',
    short: 'Tokens gratis enviados a billeteras, por lo general para promocionar un proyecto nuevo o premiar a los primeros usuarios.',
    body: [
      'Algunos airdrops son reales y otros son una trampa. Un token que aparece en tu billetera sin pedirlo, con un enlace para "reclamar" más, suele ser una estafa que te hace firmar una aprobación peligrosa.',
      'Los tokens recibidos por airdrop pueden contar como ingreso para impuestos. Revisa la guía vigente de la CRA (la agencia tributaria de Canadá).',
    ],
    matches: ['airdrop', 'airdrops'],
  },
  altcoin: {
    term: 'Altcoin',
    short: 'Cualquier criptomoneda que no sea bitcoin.',
    body: [
      'El ether, el SOL y miles de monedas más pequeñas son altcoins. Van desde grandes redes con muchos usuarios hasta proyectos casi sin uso ni liquidez.',
      'Las altcoins pequeñas pueden perder la mayor parte de su valor rápidamente. Los precios cripto pueden caer rápido y puedes perder dinero.',
    ],
    matches: ['altcoin', 'altcoins'],
  },
  bitcoin: {
    term: 'Bitcoin',
    short: 'La primera criptomoneda, lanzada en 2009, con una oferta fija de poco menos de 21 millones de monedas.',
    body: [
      'Bitcoin funciona en su propia red, asegurada por prueba de trabajo. La mayoría lo usa como ahorro o para pagar, más que para ejecutar aplicaciones.',
      'Si solo te interesa bitcoin, nuestro sitio hermano GoFullBitcoin lo cubre a fondo.',
    ],
    matches: ['bitcoin', 'BTC'],
  },
  blockchain: {
    term: 'Blockchain (cadena de bloques)',
    short: 'Un registro compartido de transacciones, guardado en bloques enlazados por muchas computadoras, para que ninguna empresa lo controle sola.',
    body: [
      'Cada red cripto tiene su propia blockchain y sus propias reglas. Bitcoin, Ethereum y Solana son cadenas separadas, y las monedas no pueden pasar de una a otra sin un puente o un exchange.',
      'La mayoría de las blockchains son públicas: cualquiera puede ver los montos y las direcciones de una transacción, aunque no los nombres detrás.',
    ],
    matches: ['blockchain', 'blockchains', 'cadena de bloques', 'cadenas de bloques'],
  },
  bridge: {
    term: 'Puente (bridge)',
    short: 'Un servicio que mueve tokens de una blockchain a otra, por lo general bloqueándolos de un lado y emitiendo una copia del otro.',
    body: [
      'Los puentes te permiten usar activos en otra red, por ejemplo mover USDC de Ethereum a una capa 2. La copia vale lo que vale el puente que la respalda.',
      'Los puentes han sido blanco frecuente de hackeos. Usa puentes conocidos, empieza con un monto pequeño y verifica que estés en el sitio correcto.',
    ],
    matches: ['puente', 'puentes', 'bridge'],
  },
  'capital-gain': {
    term: 'Ganancia de capital',
    short: 'La utilidad cuando te deshaces de un criptoactivo por más de su costo base ajustado. La pérdida de capital es lo contrario.',
    body: [
      'En Canadá, la CRA en general trata las criptomonedas como un bien. Venderlas, intercambiarlas o gastarlas suele generar una ganancia o pérdida de capital, y parte de la ganancia paga impuestos. Si operas como negocio, la CRA puede tratarlo como ingreso empresarial.',
      'Las pérdidas de capital pueden compensar las ganancias de capital. Las reglas cambian: revisa la guía vigente de la CRA o habla con un profesional fiscal. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['ganancia de capital', 'ganancias de capital', 'pérdida de capital', 'pérdidas de capital'],
  },
  exchange: {
    term: 'Exchange (casa de cambio cripto)',
    short: 'Una empresa donde compras, vendes e intercambias criptomonedas por dinero, y que las guarda por ti hasta que las retiras.',
    body: [
      'Para usar un exchange abres una cuenta, verificas tu identidad y agregas dinero. En Canadá, busca uno registrado ante FINTRAC y, cuando aplique, ante los reguladores de valores canadienses.',
      'Mientras tus criptomonedas estén en un exchange, están en custodia de terceros. Mucha gente retira lo que guarda a largo plazo a su propia billetera.',
    ],
    matches: ['exchange', 'exchanges', 'exchange centralizado', 'exchanges centralizados', 'plataforma de trading', 'plataformas de trading'],
  },
  'cold-storage': {
    term: 'Almacenamiento en frío',
    short: 'Guardar las llaves de tus criptomonedas en un dispositivo que nunca se conecta a internet.',
    body: [
      'La billetera física es la forma más común de almacenamiento en frío. Firma las transacciones en el dispositivo, así que las llaves nunca quedan expuestas a tu teléfono o computadora.',
      'El almacenamiento en frío sirve para lo que no piensas mover seguido. Deja un saldo pequeño en una billetera caliente para el día a día.',
    ],
    matches: ['almacenamiento en frío', 'cold storage'],
  },
  custodial: {
    term: 'Custodia de terceros',
    short: 'Una empresa guarda las llaves de tus criptomonedas, así que dependes de ella para poder retirarlas.',
    body: [
      'Las criptomonedas en un exchange, o en una app que guarda las llaves, están en custodia de terceros. Es cómodo, pero si la empresa congela los retiros, la hackean o quiebra, podrías no recuperarlas.',
      'Guardar tú mismo las llaves se llama autocustodia.',
    ],
    matches: ['custodia de terceros', 'custodio', 'custodios', 'custodial', 'billetera custodial'],
  },
  'decentralized-exchange': {
    term: 'Exchange descentralizado (DEX)',
    short: 'Una app que intercambia tokens directamente desde tu billetera mediante contratos inteligentes, sin una empresa que guarde tus fondos.',
    body: [
      'Conectas una billetera de autocustodia, eliges los tokens y firmas el intercambio. Los precios salen de pools de liquidez, así que una operación grande en un pool pequeño puede sufrir deslizamiento.',
      'No hay soporte ni verificación de identidad, y cualquiera puede listar un token, incluso falsos. Revisa la dirección del contrato del token antes de intercambiar.',
    ],
    matches: ['exchange descentralizado', 'exchanges descentralizados', 'DEX'],
  },
  defi: {
    term: 'DeFi',
    short: 'Finanzas descentralizadas: prestar, pedir prestado, intercambiar y generar rendimiento con contratos inteligentes en lugar de empresas.',
    body: [
      'Las apps DeFi funcionan en blockchains como Ethereum y Solana. Las usas desde tu propia billetera, y las reglas están en código público.',
      'El código puede tener errores, los precios pueden moverse en tu contra y no hay seguro de depósitos. Empieza con poco y entiende cada paso antes de firmar.',
    ],
    matches: ['DeFi', 'finanzas descentralizadas'],
  },
  disposition: {
    term: 'Disposición',
    short: 'Vender, intercambiar, gastar o regalar criptomonedas. En Canadá, cada una es un evento fiscal que debes registrar.',
    body: [
      'Cambiar ether por SOL es una disposición del ether, aunque no se mueva ni un dólar. Pagar algo con cripto también lo es.',
      'Mover criptomonedas entre tus propias billeteras no es una disposición, pero guarda un registro del movimiento. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['disposición', 'disposiciones'],
  },
  'dollar-cost-averaging': {
    term: 'Compras periódicas (DCA)',
    short: 'Comprar un monto fijo en dinero según un calendario, sin importar el precio.',
    body: [
      'En lugar de intentar adivinar el mejor día para comprar, compras lo mismo cada semana o cada mes. Muchos exchanges pueden hacerlo por ti con una compra recurrente.',
      'Así repartes tus compras entre muchos precios. No garantiza ganancias ni te protege de pérdidas.',
    ],
    matches: ['compras periódicas', 'compra recurrente', 'compras recurrentes', 'promedio del costo', 'DCA'],
  },
  ethereum: {
    term: 'Ethereum',
    short: 'Una blockchain que ejecuta contratos inteligentes. Su moneda es el ether (ETH), que paga las comisiones de gas de la red.',
    body: [
      'Ethereum aloja muchos tokens, stablecoins y apps DeFi. Usa prueba de participación: los validadores bloquean ether para asegurar la red.',
      'Las comisiones en Ethereum pueden ser altas cuando la red está congestionada, por eso mucha gente usa redes de capa 2 construidas encima.',
    ],
    matches: ['ethereum', 'ether', 'ETH'],
  },
  fintrac: {
    term: 'FINTRAC',
    short: 'La agencia de inteligencia financiera de Canadá. Las empresas cripto que atienden a canadienses deben registrarse ante ella como negocios de servicios monetarios.',
    body: [
      'FINTRAC (Centro de Análisis de Transacciones y Reportes Financieros de Canadá) aplica las reglas contra el lavado de dinero. Los exchanges deben registrarse, verificar a sus clientes y reportar algunas transacciones.',
      'Antes de abrir una cuenta puedes revisar si una empresa aparece en el registro público de negocios de servicios monetarios de FINTRAC.',
    ],
    matches: ['FINTRAC'],
  },
  'gas-fee': {
    term: 'Comisión de gas',
    short: 'La comisión de red que pagas para hacer una transacción o usar una app en Ethereum y blockchains similares.',
    body: [
      'El gas paga a los validadores por procesar tu transacción. Se paga en la moneda propia de la red, así que necesitas un poco de ether en Ethereum, o de SOL en Solana, incluso para mover una stablecoin.',
      'Las comisiones suben cuando la red está congestionada. Las redes de capa 2 suelen costar mucho menos.',
    ],
    matches: ['comisión de gas', 'comisiones de gas', 'gas', 'comisión de red', 'comisiones de red', 'comisión de transacción', 'comisiones de transacción'],
  },
  'hardware-wallet': {
    term: 'Billetera física (hardware wallet)',
    short: 'Un pequeño dispositivo que guarda tus llaves cripto sin conexión y firma las transacciones en el propio dispositivo.',
    body: [
      'Lo conectas a una app para ver saldos y preparar transacciones, y confirmas cada una en la pantalla del dispositivo. Verifica que sea compatible con todas las redes que piensas usar.',
      'Cómprala directo al fabricante, configúrala tú mismo y anota la frase de recuperación. Si pierdes tus llaves o tus palabras de recuperación, puedes perder tus criptomonedas.',
    ],
    matches: ['billetera física', 'billeteras físicas', 'hardware wallet', 'hardware wallets', 'billetera de hardware'],
  },
  'hot-wallet': {
    term: 'Billetera caliente',
    short: 'Una app o extensión del navegador conectada a internet, buena para montos pequeños y para usar apps.',
    body: [
      'Las billeteras calientes son gratis, te dejan guardar tus propias llaves y conectarte a apps DeFi. Como están en línea, quedan más expuestas a malware, phishing y aprobaciones peligrosas.',
      'Una combinación común: una billetera caliente para el día a día y una billetera física para el resto.',
    ],
    matches: ['billetera caliente', 'billeteras calientes', 'hot wallet', 'billetera móvil', 'billetera de software', 'extensión de billetera'],
  },
  'know-your-customer': {
    term: 'Conoce a tu cliente (KYC)',
    short: 'Las verificaciones de identidad que un exchange debe hacer antes de que puedas comprar, como identificación con foto y comprobante de domicilio.',
    body: [
      'Las plataformas canadienses deben verificar quién eres según las reglas de FINTRAC. Por lo general piden una foto de tu identificación, una selfie y a veces comprobante de domicilio o del origen de tus fondos.',
      'A partir de ahí, tu identidad queda ligada a lo que compras y a las direcciones a las que retiras.',
    ],
    matches: ['KYC', 'conoce a tu cliente', 'verificación de identidad'],
  },
  'layer-2': {
    term: 'Capa 2',
    short: 'Una red construida sobre una blockchain para que las transacciones sean más baratas y rápidas, apoyándose en la cadena principal para la seguridad.',
    body: [
      'Arbitrum, Optimism y Base son redes de capa 2 para Ethereum. Lightning Network es una capa 2 para Bitcoin.',
      'Los tokens en una capa 2 están en una red distinta a los mismos tokens en la cadena principal. Al retirar de un exchange, elige la red que espera tu billetera.',
    ],
    matches: ['capa 2', 'capas 2', 'layer 2', 'L2', 'rollup', 'rollups'],
  },
  'limit-order': {
    term: 'Orden límite',
    short: 'Una orden para comprar o vender solo al precio que fijas o a uno mejor.',
    body: [
      'Una orden límite espera a que el mercado llegue a tu precio. Puede ejecutarse en parte, por completo o no ejecutarse.',
      'En muchos exchanges, las órdenes límite pagan comisiones más bajas que las órdenes de mercado.',
    ],
    matches: ['orden límite', 'órdenes límite', 'orden limitada'],
  },
  liquidity: {
    term: 'Liquidez',
    short: 'Qué tan fácil es comprar o vender un activo sin mover su precio.',
    body: [
      'Las monedas grandes en exchanges grandes suelen tener liquidez profunda. Un token pequeño puede tener tan pocos compradores que una venta modesta hunde su precio.',
      'En un exchange descentralizado, la liquidez está en pools financiados por usuarios, que reciben parte de las comisiones a cambio.',
    ],
    matches: ['liquidez', 'pool de liquidez', 'pools de liquidez'],
  },
  'market-cap': {
    term: 'Capitalización de mercado',
    short: 'El precio de una moneda multiplicado por cuántas monedas hay en circulación.',
    body: [
      'La capitalización da una idea aproximada del tamaño, pero unas pocas operaciones pueden mover el precio de una moneda poco negociada, y con él su capitalización.',
      'No es dinero que alguien haya invertido, y no dice nada sobre si un proyecto es útil o seguro.',
    ],
    matches: ['capitalización de mercado', 'capitalización', 'market cap'],
  },
  'market-order': {
    term: 'Orden de mercado',
    short: 'Una orden para comprar o vender de inmediato al mejor precio disponible.',
    body: [
      'Una orden de mercado se ejecuta al instante, pero tomas lo que ofrezca el libro de órdenes en ese momento, que puede ser peor que el precio que viste en un día agitado.',
      'Los botones simples de "Comprar" en muchas apps colocan órdenes de mercado y a menudo suman un spread además de la comisión.',
    ],
    matches: ['orden de mercado', 'órdenes de mercado'],
  },
  memo: {
    term: 'Memo o etiqueta de destino',
    short: 'Un código extra que algunas redes y exchanges piden con un depósito para que llegue a la cuenta correcta.',
    body: [
      'Redes como XRP Ledger y Stellar, y algunas direcciones de depósito de exchanges, comparten una sola dirección entre muchos clientes. El memo o la etiqueta le dice al exchange que el depósito es tuyo.',
      'Si la pantalla de depósito muestra un memo o una etiqueta, inclúyelo exactamente. Sin él, recuperar los fondos puede tardar semanas o fallar.',
    ],
    matches: ['memo', 'memos', 'etiqueta de destino', 'destination tag'],
  },
  network: {
    term: 'Red',
    short: 'La blockchain por la que viaja una transferencia. Enviar un token por la red equivocada puede hacer que lo pierdas.',
    body: [
      'USDC, por ejemplo, existe en Ethereum, Solana y varias redes de capa 2. Al retirar de un exchange te pregunta qué red usar, y la billetera que recibe debe ser compatible con la misma.',
      'Envía primero un monto pequeño de prueba cada vez que uses una dirección o una red nueva.',
    ],
    matches: ['red equivocada', 'red de retiro', 'red de depósito'],
  },
  nft: {
    term: 'NFT (token no fungible)',
    short: 'Un token único en una blockchain que apunta a una obra, un boleto u otro objeto.',
    body: [
      'Tener un NFT significa controlar el token. No siempre te da los derechos de autor ni el archivo, que muchas veces está guardado en otro lugar.',
      'Muchos NFT tienen poco o ningún mercado de reventa. Las colecciones falsas y los enlaces de phishing son comunes.',
    ],
    matches: ['NFT', 'NFTs', 'token no fungible', 'tokens no fungibles'],
  },
  phishing: {
    term: 'Phishing',
    short: 'Sitios, mensajes y agentes de soporte falsos que te engañan para que entregues tu frase de recuperación o firmes una transacción peligrosa.',
    body: [
      'Trucos comunes: copias de sitios de billeteras, airdrops falsos y cuentas de "soporte" que te escriben primero. Ninguna empresa real te pedirá nunca tu frase de recuperación.',
      'Guarda en favoritos los sitios que usas, lee lo que firmas y nunca escribas tu frase de recuperación en un sitio web.',
    ],
    matches: ['phishing', 'sitio de phishing', 'sitios de phishing', 'enlace de phishing', 'enlaces de phishing', 'suplantación'],
  },
  'private-key': {
    term: 'Llave privada',
    short: 'El secreto que permite mover criptomonedas. Quien la tiene controla los fondos.',
    body: [
      'Tu billetera crea las llaves privadas a partir de tu frase de recuperación y las usa para firmar transacciones. Respaldas la frase, no cada llave.',
      'Nunca compartas una llave ni una frase de recuperación. Si pierdes tus llaves o tus palabras de recuperación, puedes perder tus criptomonedas.',
    ],
    matches: ['llave privada', 'llaves privadas', 'clave privada', 'claves privadas'],
  },
  'proof-of-stake': {
    term: 'Prueba de participación',
    short: 'Una forma de asegurar una blockchain en la que los validadores bloquean monedas y pueden perder parte de ellas si rompen las reglas.',
    body: [
      'Ethereum y Solana usan prueba de participación. Los validadores son elegidos para agregar bloques en proporción a lo que tienen en staking, y reciben recompensas por hacerlo honestamente.',
      'Usa mucha menos energía que la prueba de trabajo, con otras ventajas y desventajas en cómo se reparte la participación entre los tenedores.',
    ],
    matches: ['prueba de participación', 'proof of stake'],
  },
  'proof-of-work': {
    term: 'Prueba de trabajo',
    short: 'Una forma de asegurar una blockchain en la que los mineros gastan energía de cómputo para agregar bloques. Bitcoin la usa.',
    body: [
      'Como cada bloque cuesta energía, reescribir bloques pasados implicaría rehacer ese trabajo más rápido que el resto de la red, lo que hace muy caro atacar el registro.',
      'Los mineros reciben monedas nuevas y comisiones por cada bloque que agregan.',
    ],
    matches: ['prueba de trabajo', 'proof of work'],
  },
  'public-key': {
    term: 'Llave pública',
    short: 'La mitad que puedes compartir de un par de llaves. Tu billetera la usa para crear las direcciones a las que te envían criptomonedas.',
    body: [
      'Una llave pública se deriva de una llave privada, pero la privada no se puede deducir a partir de ella.',
      'Compartir una dirección es seguro. Muestra lo que se envió a ella, pero no sirve para gastar.',
    ],
    matches: ['llave pública', 'llaves públicas', 'clave pública', 'claves públicas'],
  },
  'recovery-phrase': {
    term: 'Frase de recuperación',
    short: 'Una lista de 12 o 24 palabras que puede restaurar tu billetera y todo lo que contiene. También se llama frase semilla.',
    body: [
      'Tu billetera muestra las palabras una sola vez, al configurarla. Anótalas en orden, en papel o metal, y guárdalas en un lugar seguro y privado. Cualquiera que las vea puede llevarse tus criptomonedas.',
      'Nunca les tomes foto, no las guardes en la nube ni las escribas en un sitio web. Si pierdes tus llaves o tus palabras de recuperación, puedes perder tus criptomonedas.',
    ],
    matches: ['frase de recuperación', 'frases de recuperación', 'frase semilla', 'frases semilla', 'palabras de recuperación', 'palabras semilla', 'seed phrase'],
  },
  'self-custody': {
    term: 'Autocustodia',
    short: 'Guardar las llaves de tus propias criptomonedas en una billetera que tú controlas, en lugar de dejarlas con una empresa.',
    body: [
      'Con autocustodia, nadie puede congelar tus fondos, y puedes usar apps DeFi directamente. También cargas con la responsabilidad: no hay soporte que restablezca una llave perdida.',
      'Empieza con un monto pequeño, practica restaurar desde tu frase de recuperación y luego mueve más. Si pierdes tus llaves o tus palabras de recuperación, puedes perder tus criptomonedas.',
    ],
    matches: ['autocustodia', 'auto custodia', 'no custodial'],
  },
  slippage: {
    term: 'Deslizamiento (slippage)',
    short: 'La diferencia entre el precio que esperabas en una operación y el que obtuviste.',
    body: [
      'El deslizamiento ocurre cuando el precio se mueve antes de que tu orden se ejecute, o cuando tu orden es grande comparada con la liquidez disponible.',
      'Los exchanges descentralizados te dejan fijar un deslizamiento máximo. Un valor muy alto puede exponerte a un precio mucho peor.',
    ],
    matches: ['deslizamiento', 'slippage'],
  },
  'smart-contract': {
    term: 'Contrato inteligente',
    short: 'Un programa en una blockchain que se ejecuta exactamente como está escrito, como un token, un pool de intercambio o una app de préstamos.',
    body: [
      'Los contratos inteligentes permiten que las apps funcionen sin una empresa en medio. Una vez publicados, muchos no se pueden cambiar, así que los errores pueden salir caros.',
      'Interactuar con un contrato significa firmar una transacción desde tu billetera. Lee lo que apruebas antes de firmar.',
    ],
    matches: ['contrato inteligente', 'contratos inteligentes', 'dirección del contrato', 'smart contract'],
  },
  solana: {
    term: 'Solana',
    short: 'Una blockchain rápida y de comisiones bajas, con prueba de participación. Su moneda es el SOL.',
    body: [
      'Solana aloja tokens, stablecoins y apps DeFi, y usa sus propias billeteras y su propio formato de dirección. Necesitas un poco de SOL para pagar comisiones, incluso para mover otros tokens.',
      'Los tokens en Solana no se pueden enviar a una dirección de Ethereum, ni al revés. Revisa la red en cada transferencia.',
    ],
    matches: ['solana', 'SOL'],
  },
  spread: {
    term: 'Spread (diferencial)',
    short: 'La diferencia entre el precio de compra y el de venta en el mismo momento.',
    body: [
      'Algunas apps anuncian comisiones bajas o nulas, pero meten su cobro en el spread. Compara el precio que te ofrecen con el precio de mercado para ver el costo real.',
      'Un spread amplio te cuesta al entrar y otra vez al salir.',
    ],
    matches: ['spread', 'spreads', 'diferencial'],
  },
  stablecoin: {
    term: 'Stablecoin (moneda estable)',
    short: 'Un token diseñado para mantener un valor estable, por lo general un dólar estadounidense o canadiense.',
    body: [
      'La mayoría de las stablecoins, como USDC, están respaldadas por efectivo y deuda pública de corto plazo en manos del emisor. Se usan para mover dólares entre exchanges y apps, o para salir de monedas más volátiles.',
      'Una stablecoin es tan confiable como su emisor y sus reservas, y puede cotizar por debajo de su objetivo. No es un depósito bancario ni está cubierta por un seguro de depósitos.',
    ],
    matches: ['stablecoin', 'stablecoins', 'moneda estable', 'monedas estables'],
  },
  staking: {
    term: 'Staking',
    short: 'Bloquear monedas para ayudar a operar una red de prueba de participación, a cambio de recompensas.',
    body: [
      'Puedes hacer staking con un exchange, con un servicio de staking o delegando a un validador desde tu propia billetera. Las monedas en staking pueden tardar días o semanas en volver a estar disponibles.',
      'Las recompensas no están garantizadas, y un validador que rompe las reglas puede perder parte de lo depositado. Las recompensas pueden contar como ingreso para impuestos; revisa la guía vigente de la CRA.',
    ],
    matches: ['staking', 'en staking', 'recompensas de staking'],
  },
  'tax-software': {
    term: 'Software de impuestos cripto',
    short: 'Apps que importan tu historial de exchanges y billeteras y calculan tu costo base ajustado y tus ganancias por activo.',
    body: [
      'Conectas tus exchanges por API o subes sus exportaciones, agregas las direcciones de tus billeteras y el software empareja compras, ventas y transferencias entre tus propias cuentas.',
      'Revisa los resultados. Las transferencias que faltan suelen aparecer como ganancias falsas. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['software de impuestos', 'software de impuestos cripto', 'herramienta de impuestos', 'herramientas de impuestos'],
  },
  token: {
    term: 'Token',
    short: 'Un criptoactivo que vive en otra blockchain, como USDC en Ethereum, en lugar de tener su propia red.',
    body: [
      'Cualquiera puede crear un token con un contrato inteligente, y un token puede copiar el nombre y el logo de un proyecto real. La dirección del contrato es lo que identifica al verdadero.',
      'Monedas como bitcoin, ether y SOL pagan las comisiones en sus propias redes. Los tokens usan esas redes y necesitan la moneda nativa para las comisiones.',
    ],
    matches: ['token', 'tokens'],
  },
  'token-approval': {
    term: 'Aprobación de token',
    short: 'El permiso que le das a un contrato inteligente para mover un token desde tu billetera, a menudo necesario antes de un intercambio.',
    body: [
      'Las aprobaciones pueden ser por un monto exacto o ilimitadas. Una aprobación ilimitada a un contrato malicioso o hackeado le permite vaciar ese token más adelante sin volver a pedirte permiso.',
      'Aprueba solo lo que necesitas y revoca las aprobaciones viejas con una herramienta de revocación o en la configuración de tu billetera.',
    ],
    matches: ['aprobación de token', 'aprobaciones de token', 'aprobación ilimitada', 'aprobaciones ilimitadas'],
  },
  usdc: {
    term: 'USDC',
    short: 'Una stablecoin en dólares estadounidenses emitida por Circle, respaldada por efectivo y deuda de corto plazo del gobierno de EE. UU.',
    body: [
      'USDC existe en muchas redes, como Ethereum, Solana y varias capas 2. Al enviarla, la red importa tanto como la dirección.',
      'Como toda stablecoin, depende de su emisor y sus reservas, y no está cubierta por un seguro de depósitos.',
    ],
    matches: ['USDC'],
  },
  validator: {
    term: 'Validador',
    short: 'Una computadora que pone monedas en staking para revisar transacciones y agregar bloques en una red de prueba de participación.',
    body: [
      'Los validadores reciben recompensas por trabajar honestamente y, en algunas redes, pueden perder parte de lo depositado (el "slashing") si rompen las reglas o se desconectan.',
      'Cuando delegas o haces staking con un servicio, eliges qué validador hace ese trabajo por ti.',
    ],
    matches: ['validador', 'validadores', 'slashing'],
  },
  volatility: {
    term: 'Volatilidad',
    short: 'Cuánto y qué tan rápido se mueve un precio. Los precios cripto pueden caer rápido y puedes perder dinero.',
    body: [
      'Los precios cripto a menudo se mueven más en un día que muchas acciones en un mes. Las monedas pequeñas suelen oscilar más que las grandes.',
      'Pon solo lo que podrías ver caer con fuerza, y planea las caídas antes de que lleguen.',
    ],
    matches: ['volatilidad', 'volátil', 'volátiles'],
  },
  'wallet-address': {
    term: 'Dirección de billetera',
    short: 'Una cadena de letras y números, o un código QR, que le indica a alguien a dónde enviarte criptomonedas en una red determinada.',
    body: [
      'Cada red tiene su propio formato de dirección. Una dirección de Ethereum también puede recibir tokens en las capas 2 de Ethereum, pero una dirección de Solana es distinta.',
      'Las transferencias no se pueden revertir. Revisa los primeros y los últimos caracteres, confirma la red y prueba primero con un monto pequeño.',
    ],
    matches: ['dirección de billetera', 'direcciones de billetera', 'dirección de recepción', 'dirección de depósito', 'direcciones de depósito'],
  },
  'wrapped-token': {
    term: 'Token envuelto (wrapped)',
    short: 'Un token en una blockchain que representa un activo de otra, como bitcoin representado en Ethereum.',
    body: [
      'Los tokens envueltos te permiten usar un activo en apps de otra cadena. El original lo guarda un custodio o un puente, y la versión envuelta es tan segura como quien lo guarda.',
      'El ether envuelto (WETH) es un caso especial: una versión en token del ether dentro del mismo Ethereum, que usan algunas apps.',
    ],
    matches: ['token envuelto', 'tokens envueltos', 'WBTC', 'WETH', 'bitcoin envuelto', 'ether envuelto', 'wrapped'],
  },
  cryptocurrency: {
    term: 'Criptomoneda',
    short: 'Dinero digital que funciona en una blockchain en lugar de pasar por un banco, cuya propiedad se demuestra con llaves criptográficas.',
    body: [
      'Bitcoin fue la primera criptomoneda. Le siguieron miles, desde grandes redes como Ethereum y Solana hasta tokens pequeños con poco uso. Cada una sigue sus propias reglas, fijadas por software y no por un banco central.',
      'Quien tiene las llaves privadas controla las monedas, así que una llave perdida o un pago a un estafador por lo general no se puede revertir. Los precios pueden caer rápido y puedes perder dinero.',
    ],
    matches: ['criptomoneda', 'criptomonedas', 'criptoactivo', 'criptoactivos', 'activo digital', 'activos digitales'],
  },
  'crypto-wallet': {
    term: 'Billetera cripto',
    short: 'Una app o un dispositivo que guarda las llaves de tus criptomonedas y te permite enviar, recibir y ver tu saldo.',
    body: [
      'La billetera no guarda las monedas; esas siguen en la blockchain. Guarda las llaves que demuestran que son tuyas. Una billetera caliente vive en un teléfono o computadora; una física, en un dispositivo aparte.',
      'Al configurarla te muestra una frase de recuperación. Anótala sin conexión y mantenla en privado: cualquiera que la vea puede llevarse todo lo que hay en la billetera.',
    ],
    matches: ['billetera cripto', 'billeteras cripto', 'app de billetera', 'apps de billetera'],
  },
  mining: {
    term: 'Minería',
    short: 'Usar computadoras especializadas para agregar bloques a una blockchain de prueba de trabajo, a cambio de monedas nuevas y comisiones.',
    body: [
      'Los mineros compiten por encontrar un bloque válido. El ganador lo agrega a la cadena y cobra la recompensa del bloque más las comisiones de las transacciones que contiene. Bitcoin es la moneda minada más conocida.',
      'Hoy la minería requiere máquinas hechas para eso y electricidad barata. Las ofertas de "minería en la nube" con rendimientos diarios fijos son una estafa común.',
    ],
    matches: ['minería', 'minero', 'mineros', 'minería cripto'],
  },
  'crypto-etf': {
    term: 'ETF cripto',
    short: 'Un fondo que cotiza en bolsa y tiene criptomonedas, o contratos ligados a su precio, para que te expongas a ellas desde una cuenta de corretaje.',
    body: [
      'Un ETF spot tiene las monedas mismas; otros tienen contratos de futuros. Canadá listó algunos de los primeros ETF spot de bitcoin en 2021, y luego llegaron fondos de ether.',
      'Nunca tienes las llaves, así que no puedes retirar monedas ni usarlas en una blockchain. Pagas una comisión anual de administración, y el precio igual se mueve con el mercado.',
    ],
    matches: ['ETF', 'ETFs', 'ETF cripto', 'ETF spot', 'fondo cotizado', 'fondos cotizados'],
  },
  memecoin: {
    term: 'Memecoin',
    short: 'Un token creado alrededor de un chiste, una mascota o una tendencia en internet, por lo general sin un producto detrás.',
    body: [
      'Las memecoins viven de la atención. Su precio puede saltar con una publicación viral y desplomarse igual de rápido, y muchas las lanzan personas que planean venderles a los que compren después.',
      'Tómalas como especulación. Revisa quién tiene la mayor parte de la oferta y si el contrato deja vender a todos, y nunca pongas más de lo que puedes permitirte perder.',
    ],
    matches: ['memecoin', 'memecoins', 'meme coin', 'meme coins'],
  },
  tokenomics: {
    term: 'Tokenómica',
    short: 'Cómo se emite y reparte un token: cuántos existen, quién los tiene, cómo se liberan los nuevos y para qué sirven.',
    body: [
      'Mira la oferta circulante (los tokens que se negocian hoy), la oferta máxima y la valoración totalmente diluida (FDV), que pone precio a todos los tokens que llegarán a existir. Una gran diferencia significa que muchos tokens aún están por desbloquearse y venderse.',
      'Revisa cuánto tienen el equipo y los primeros inversionistas, y cuándo se desbloquean sus tokens. Los desbloqueos grandes suelen sumar presión de venta.',
    ],
    matches: ['tokenómica', 'tokenomics', 'oferta circulante', 'valoración totalmente diluida', 'FDV', 'desbloqueo de tokens'],
  },
  'white-paper': {
    term: 'White paper (documento técnico)',
    short: 'Un documento en el que un proyecto cripto explica qué está construyendo, cómo funciona y para qué debería servir su token.',
    body: [
      'El white paper de Bitcoin, publicado en 2008, marcó el modelo. Un buen white paper describe el problema, el diseño y los riesgos con palabras claras.',
      'Un white paper es una promesa, no una prueba. Metas vagas, rendimientos garantizados o una oferta concentrada en el equipo son señales de alerta.',
    ],
    matches: ['white paper', 'white papers', 'whitepaper', 'documento técnico'],
  },
  hodl: {
    term: 'HODL',
    short: 'Jerga cripto para aguantar las subidas y bajadas en lugar de vender. Nació como un error de escritura de "hold" en un foro en 2013.',
    body: [
      'Hoy se lee como "hold on for dear life" (aguanta como puedas). Describe un enfoque de largo plazo: comprar, guardar tus monedas en una billetera que controlas e ignorar el precio del día.',
      'Aguantar no elimina el riesgo. Los precios pueden seguir bajos durante años, y algunas monedas nunca se recuperan.',
    ],
    matches: ['HODL', 'hodlear', 'hodler', 'hodlers'],
  },
  'fomo-and-fud': {
    term: 'FOMO y FUD',
    short: 'El FOMO es el miedo a quedarse fuera que empuja a comprar después de que sube el precio. El FUD es miedo, incertidumbre y duda que se difunden para bajar los precios.',
    body: [
      'Ambos son presiones emocionales, y ambos se usan para venderte algo. Una avalancha de publicaciones que te dicen que compres ya, o que un proyecto está por caer, es motivo para ir más despacio.',
      'Un plan por escrito ayuda: decide cuánto vas a comprar, cada cuánto y cuándo venderías, antes de que el mercado se alborote.',
    ],
    matches: ['FOMO', 'FUD', 'miedo a quedarse fuera', 'miedo, incertidumbre y duda'],
  },
  'bull-and-bear-markets': {
    term: 'Mercado alcista y bajista',
    short: 'Un mercado alcista es un periodo largo de precios al alza; uno bajista, un periodo largo de precios a la baja.',
    body: [
      'El mundo cripto ha tenido varios de cada uno. Una racha alcista puede hacer que las ganancias parezcan fáciles; un mercado bajista, a veces llamado "invierno cripto", puede durar años, y en ellos muchas monedas han perdido casi todo su valor.',
      'Nadie puede anticipar el cambio de forma confiable. Comprar montos pequeños con el tiempo y poner solo lo que puedes permitirte perder ayudan a mantener la calma en ambos.',
    ],
    matches: ['mercado alcista', 'mercados alcistas', 'mercado bajista', 'mercados bajistas', 'racha alcista', 'invierno cripto'],
  },
  'all-time-high': {
    term: 'Máximo histórico (ATH)',
    short: 'El precio más alto al que se ha negociado un activo.',
    body: [
      'La noticia de un nuevo máximo histórico atrae compradores nuevos, justo cuando el FOMO es más fuerte. Muchas monedas nunca volvieron al máximo que marcaron en un ciclo anterior.',
      'Un máximo pasado no dice nada sobre hacia dónde va el precio.',
    ],
    matches: ['máximo histórico', 'máximos históricos', 'ATH'],
  },
  'rug-pull': {
    term: 'Rug pull (estafa de salida)',
    short: 'Una estafa en la que los responsables de un token o proyecto se quedan con el dinero de los inversionistas y desaparecen.',
    body: [
      'Formas comunes: el equipo vacía el pool de liquidez, vende una gran oferta oculta o publica un contrato que impide vender a todos los demás (un "honeypot").',
      'Señales de alerta: equipos anónimos, liquidez sin bloquear, pocas billeteras con casi toda la oferta y presión para comprar rápido. Usa solo dinero que puedas permitirte perder.',
    ],
    matches: ['rug pull', 'rug pulls', 'estafa de salida', 'estafas de salida', 'honeypot'],
  },
  'pump-and-dump': {
    term: 'Pump and dump (inflar y vender)',
    short: 'Un esquema en el que un grupo infla con publicidad una moneda pequeña para subir su precio y luego les vende a los compradores que atrajo.',
    body: [
      'Estos esquemas se organizan en grupos de chat y redes sociales, a menudo con promotores pagados. El precio se dispara, los organizadores venden y los últimos compradores se quedan con una moneda que vale mucho menos.',
      'La manipulación del mercado es ilegal en Canadá y en muchos otros países. Un dato para comprar una moneda pequeña "antes de que despegue" es una señal de alerta.',
    ],
    matches: ['pump and dump', 'pump-and-dump', 'inflar y vender'],
  },
  'two-factor-authentication': {
    term: 'Autenticación de dos factores (2FA)',
    short: 'Una segunda verificación al iniciar sesión, como un código de una app o una llave de seguridad física, además de tu contraseña.',
    body: [
      'Actívala en cada exchange y cada cuenta de correo. Una app de autenticación o una llave de seguridad física es mucho más segura que los códigos por SMS, que se pueden robar con un SIM swap.',
      'Guarda tus códigos de respaldo de 2FA sin conexión. Si pierdes el teléfono sin ellos, puedes quedarte fuera de tu cuenta.',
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
  'address-poisoning': {
    term: 'Envenenamiento de direcciones',
    short: 'Una estafa en la que alguien envía una transacción mínima desde una dirección parecida a una que usas, esperando que la copies de tu historial la próxima vez.',
    body: [
      'La dirección falsa comparte los primeros y los últimos caracteres con una real. Si la copias de tu lista de transacciones, tu pago va al estafador y no se puede revertir. A los depósitos mínimos inesperados a veces se les llama ataques de polvo.',
      'Copia las direcciones desde la fuente, no desde tu historial, y revisa cada carácter antes de enviar. Guarda las direcciones de confianza en la libreta de tu billetera.',
    ],
    matches: ['envenenamiento de direcciones', 'dirección envenenada', 'ataque de polvo', 'ataques de polvo', 'dusting'],
  },
  'anti-money-laundering': {
    term: 'Prevención de lavado de dinero (AML)',
    short: 'Las leyes y verificaciones que impiden que el dinero del crimen circule por servicios financieros, incluidas las plataformas cripto.',
    body: [
      'En Canadá, las plataformas cripto se registran ante FINTRAC como negocios de servicios monetarios, verifican a sus clientes y reportan transacciones grandes o sospechosas. La "regla de viaje" las obliga a enviar los datos de quien envía y quien recibe en las transferencias más grandes.',
      'Por estas verificaciones un exchange puede preguntarte de dónde viene tu dinero o retener un retiro para revisarlo.',
    ],
    matches: ['AML', 'lavado de dinero', 'prevención de lavado de dinero', 'antilavado', 'regla de viaje'],
  },
  dao: {
    term: 'DAO (organización autónoma descentralizada)',
    short: 'Un grupo que toma decisiones por votación de quienes tienen sus tokens, con su tesorería guardada en contratos inteligentes.',
    body: [
      'Quienes tienen el token de gobernanza proponen y votan cambios, por ejemplo cómo gastar la tesorería. Muchos protocolos DeFi funcionan así.',
      'En la práctica, unos pocos tenedores grandes suelen decidir la votación, y la situación legal de las DAO sigue sin resolverse en la mayoría de los países.',
    ],
    matches: ['DAO', 'DAOs', 'organización autónoma descentralizada', 'organizaciones autónomas descentralizadas', 'token de gobernanza', 'tokens de gobernanza'],
  },
  dapp: {
    term: 'dApp (app descentralizada)',
    short: 'Una aplicación que funciona con contratos inteligentes y que usas conectando tu propia billetera.',
    body: [
      'Los exchanges descentralizados, las apps de préstamos, los mercados de NFT y los juegos son dApps. Por lo general no hay cuenta que abrir: tu billetera es tu inicio de sesión.',
      'Los sitios falsos de dApps son una forma común de robar fondos. Guarda en favoritos la dirección real y lee cada solicitud antes de aprobarla.',
    ],
    matches: ['dApp', 'dApps', 'app descentralizada', 'apps descentralizadas', 'aplicación descentralizada', 'aplicaciones descentralizadas'],
  },
  web3: {
    term: 'Web3',
    short: 'Un nombre para las apps y servicios construidos sobre blockchains, donde los usuarios guardan sus propios activos e identidad en una billetera.',
    body: [
      'La idea es una web donde tú eres dueño de tus datos y objetos digitales, en lugar de que una plataforma los tenga. DeFi, los NFT y las DAO suelen agruparse bajo esta etiqueta.',
      'El término también se usa en marketing para proyectos con poco detrás. Juzga cada app por lo que hace, no por la etiqueta.',
    ],
    matches: ['Web3', 'Web 3', 'Web 3.0'],
  },
  apy: {
    term: 'APY y APR (rendimiento anual)',
    short: 'Formas de mostrar un rendimiento anual. El APY incluye el interés compuesto (ganar sobre lo ganado); el APR, no.',
    body: [
      'Las apps de staking, préstamos y DeFi anuncian rendimientos como APY o APR. La tasa suele cambiar con el tiempo y a menudo se paga en el mismo token, así que una caída del precio puede borrar el rendimiento.',
      'Las tasas anunciadas muy altas suelen significar riesgo alto: un token nuevo, dinero prestado o un esquema insostenible. Pregunta de dónde sale el rendimiento.',
    ],
    matches: ['APY', 'APR', 'rendimiento anual', 'tasa anual', 'yield farming'],
  },
  leverage: {
    term: 'Apalancamiento',
    short: 'Operar con dinero prestado para que una posición sea mayor que tu propio depósito. Las ganancias y las pérdidas se multiplican.',
    body: [
      'Con apalancamiento de 10x, un movimiento de 10 % en tu contra puede borrar todo tu depósito. Las plataformas cierran automáticamente las posiciones apalancadas cuando las pérdidas llegan a cierto nivel.',
      'La mayoría de los productos cripto apalancados no se ofrecen a inversionistas minoristas en Canadá. Operar con apalancamiento tiene un riesgo alto de perder todo lo que pongas.',
    ],
    matches: ['apalancamiento', 'apalancado', 'apalancada', 'trading con margen', 'cuenta de margen'],
  },
  liquidation: {
    term: 'Liquidación',
    short: 'Cuando una plataforma cierra a la fuerza una posición apalancada o un préstamo porque su valor bajó demasiado para cubrir el dinero prestado.',
    body: [
      'Cada operación apalancada o préstamo respaldado por cripto tiene un precio de liquidación. Si el mercado lo alcanza, se vende tu garantía, por lo general con una comisión extra, y pierdes la mayor parte o todo.',
      'Los movimientos bruscos de precio pueden disparar muchas liquidaciones a la vez, lo que empuja los precios aún más. Menos apalancamiento aleja el precio de liquidación.',
    ],
    matches: ['liquidación', 'liquidaciones', 'liquidado', 'precio de liquidación'],
  },
  futures: {
    term: 'Futuros y perpetuos',
    short: 'Contratos que permiten apostar al precio de una moneda sin tenerla. Los futuros perpetuos no tienen fecha de vencimiento.',
    body: [
      'Los futuros suelen operarse con apalancamiento. Los perpetuos ("perps") usan un pago de financiamiento periódico entre compradores y vendedores para mantener su precio cerca del precio de mercado.',
      'Son productos complejos con alto riesgo de pérdida rápida y total, y la mayoría no se ofrecen a inversionistas minoristas en Canadá.',
    ],
    matches: ['futuros', 'contrato de futuros', 'contratos de futuros', 'futuros perpetuos', 'perpetuos', 'perps', 'tasa de financiamiento'],
  },
  'order-book': {
    term: 'Libro de órdenes',
    short: 'La lista en vivo de órdenes de compra y venta en un exchange, que muestra cuánto pagaría o aceptaría la gente a cada precio.',
    body: [
      'Las ofertas de compra están de un lado y las de venta del otro. La diferencia entre la mejor oferta de compra y la mejor de venta es el spread.',
      'Un libro de órdenes profundo tiene muchas órdenes cerca del precio actual, así que las operaciones grandes mueven menos el precio.',
    ],
    matches: ['libro de órdenes', 'libros de órdenes'],
  },
  'maker-and-taker-fees': {
    term: 'Comisiones maker y taker',
    short: 'Comisiones de trading que dependen de si tu orden se suma al libro (maker) o ejecuta una orden existente (taker).',
    body: [
      'Una orden límite que espera en el libro suele pagar la comisión maker, más baja. Una orden de mercado que se ejecuta al instante paga la comisión taker.',
      'Compara juntos la comisión, el spread y cualquier cargo por depósito o retiro. Algunas apps "sin comisiones" meten su costo en un spread más amplio.',
    ],
    matches: ['comisión maker', 'comisiones maker', 'comisión taker', 'comisiones taker', 'comisión de trading', 'comisiones de trading'],
  },
  fiat: {
    term: 'Dinero fiat',
    short: 'El dinero emitido por un gobierno, como el dólar canadiense o estadounidense, que no está respaldado por una materia prima.',
    body: [
      'En cripto, "fiat" simplemente significa dinero común. Una rampa de entrada es un servicio que convierte dinero en cripto; una rampa de salida convierte cripto de vuelta en dinero.',
      'La mayoría de las stablecoins buscan seguir una moneda fiat, por lo general el dólar estadounidense.',
    ],
    matches: ['fiat', 'dinero fiat', 'moneda fiat', 'monedas fiat', 'rampa de entrada', 'rampa de salida'],
  },
  'superficial-loss': {
    term: 'Pérdida superficial',
    short: 'Una regla fiscal canadiense que no permite deducir una pérdida de capital si vuelves a comprar el mismo activo dentro de los 30 días antes o después de venderlo.',
    body: [
      'Si vendes cripto con pérdida y tú, o alguien afiliado a ti, compra el mismo activo dentro de esa ventana de 61 días y lo sigue teniendo al final, no puedes deducir la pérdida en ese momento. Se suma al costo base ajustado de lo que volviste a comprar.',
      'Planea tus ventas con fines fiscales teniendo en cuenta esta regla. Esto es información general, no asesoría fiscal.',
    ],
    matches: ['pérdida superficial', 'pérdidas superficiales', 'regla de pérdida superficial'],
  },
  'block-explorer': {
    term: 'Explorador de bloques',
    short: 'Un sitio web que permite a cualquiera consultar transacciones, direcciones y bloques en una blockchain pública.',
    body: [
      'Pega un ID de transacción o una dirección de billetera para ver si un pago se completó, cuántas confirmaciones tiene y qué comisión pagó. Cada blockchain tiene sus propios exploradores.',
      'Las consultas pueden vincular tu dirección IP con la dirección que buscas. Un explorador privado o tu propio nodo lo evitan.',
    ],
    matches: ['explorador de bloques', 'exploradores de bloques', 'ID de transacción', 'hash de transacción', 'TXID'],
  },
  'lightning-network': {
    term: 'Lightning Network',
    short: 'Una capa construida sobre Bitcoin para pagos rápidos y de comisiones bajas, abriendo canales de pago entre usuarios.',
    body: [
      'Los pagos Lightning se liquidan en segundos y pueden costar fracciones de centavo, lo que sirve para gastos diarios y transferencias pequeñas. Muchos exchanges ya te dejan retirar bitcoin por Lightning.',
      'Algunas billeteras Lightning son custodiales, lo que es más simple pero significa que una empresa guarda tus fondos. Deja tus ahorros más grandes en la cadena principal, en una billetera que controles.',
    ],
    matches: ['Lightning Network', 'red Lightning', 'pago Lightning', 'pagos Lightning', 'billetera Lightning', 'billeteras Lightning'],
  },
  tether: {
    term: 'Tether (USDT)',
    short: 'La stablecoin más grande por valor de mercado, emitida por Tether y diseñada para mantenerse en un dólar estadounidense.',
    body: [
      'USDT funciona en varias blockchains, como Ethereum y Tron, así que verifica que la envíes por la red que acepta quien recibe. Tether dice que respalda cada token con reservas como bonos del Tesoro de EE. UU.',
      'Su disponibilidad en plataformas canadienses ha estado limitada por las reglas de los reguladores para stablecoins. Una stablecoin puede perder su paridad con el dólar.',
    ],
    matches: ['Tether', 'USDT'],
  },
  'token-burn': {
    term: 'Quema de tokens',
    short: 'Retirar tokens de circulación para siempre enviándolos a una dirección desde la que nadie puede gastar.',
    body: [
      'Los proyectos queman tokens para reducir la oferta, y algunas redes queman parte de cada comisión. Ethereum, por ejemplo, quema la comisión base de cada transacción.',
      'Una quema no garantiza un precio más alto. Mira cuántos tokens se siguen creando y desbloqueando.',
    ],
    matches: ['quema de tokens', 'quema', 'tokens quemados', 'dirección de quema'],
  },
  'real-world-assets': {
    term: 'Activos del mundo real (RWA)',
    short: 'Tokens que representan la propiedad de cosas fuera del mundo cripto, como bonos del gobierno, bienes raíces u oro.',
    body: [
      'Tokenizar un activo pone un derecho sobre él en una blockchain, para que se pueda negociar y liquidar a cualquier hora. Los fondos tokenizados de bonos del Tesoro de EE. UU. son la categoría más grande hasta ahora.',
      'Dependes de que el emisor guarde el activo real y cumpla con el token, así que hay riesgo de empresa y riesgo legal además del riesgo cripto.',
    ],
    matches: ['activo del mundo real', 'activos del mundo real', 'activos reales', 'RWA', 'tokenización', 'tokenizado', 'tokenizados'],
  },
  'central-bank-digital-currency': {
    term: 'Moneda digital de banco central (CBDC)',
    short: 'Una forma digital del dinero de un país, emitida y controlada por su banco central.',
    body: [
      'Una CBDC es un derecho directo sobre el banco central, como el efectivo, pero electrónico. No es una criptomoneda: no hay una red abierta y el emisor controla las reglas.',
      'El Banco de Canadá estudió un dólar canadiense digital y en 2024 decidió no avanzar por ahora. Varios otros países están probando una.',
    ],
    matches: ['CBDC', 'CBDCs', 'moneda digital de banco central', 'monedas digitales de banco central', 'dólar canadiense digital'],
  },
  'proof-of-reserves': {
    term: 'Prueba de reservas',
    short: 'Una revisión tipo auditoría que muestra que un exchange tiene suficientes criptomonedas para cubrir lo que depositaron sus clientes.',
    body: [
      'Los exchanges publican sus direcciones de billetera o una prueba criptográfica, y a veces un informe de un tercero, para que los clientes verifiquen que su saldo está incluido.',
      'Es una foto de un momento. Puede no mostrar las deudas del exchange, así que no prueba que la empresa sea solvente. Retirar a tu propia billetera resuelve la duda.',
    ],
    matches: ['prueba de reservas', 'pruebas de reservas', 'proof of reserves'],
  },
  multisig: {
    term: 'Multifirma (multisig)',
    short: 'Una billetera que necesita más de una llave para aprobar una transacción, por ejemplo 2 de 3 llaves.',
    body: [
      'Las llaves pueden estar en distintos dispositivos, lugares o personas, así que perder una llave o que te la roben no hace que pierdas los fondos.',
      'La multifirma requiere más cuidado al configurarla y al recuperarla. Necesitas el archivo de configuración de la billetera además de las llaves, así que respalda ambos.',
    ],
    matches: ['multifirma', 'multisig', 'multi-firma'],
  },
  'crypto-atm': {
    term: 'Cajero cripto',
    short: 'Un quiosco que vende criptomonedas por efectivo o tarjeta de débito, y a veces las compra de vuelta.',
    body: [
      'Los cajeros cripto son rápidos, pero sus comisiones y tipos de cambio suelen ser mucho más altos que los de un exchange en línea. En Canadá, los operadores deben registrarse ante FINTRAC.',
      'Los estafadores suelen pedir a sus víctimas que depositen efectivo en un cajero cripto, haciéndose pasar por la policía, la autoridad fiscal o una pareja sentimental. Ninguna agencia real pide pagos así.',
    ],
    matches: ['cajero cripto', 'cajeros cripto', 'cajero bitcoin', 'cajeros bitcoin', 'cajero automático de bitcoin'],
  },
  satoshi: {
    term: 'Satoshi (sat)',
    short: 'La unidad más pequeña de bitcoin: una cienmillonésima parte de un bitcoin.',
    body: [
      'Un bitcoin tiene 100,000,000 de satoshis, o sats. Las billeteras y las apps de Lightning suelen mostrar saldos y comisiones en sats porque los números se leen más fácil.',
      'La unidad lleva el nombre de Satoshi Nakamoto, el creador seudónimo de Bitcoin.',
    ],
    matches: ['satoshi', 'satoshis', 'sats', 'Satoshi Nakamoto'],
  },
  'initial-coin-offering': {
    term: 'Oferta inicial de monedas (ICO)',
    short: 'La venta de un token nuevo al público, por lo general antes de que el proyecto se lance, para recaudar dinero.',
    body: [
      'Las ICO, las preventas y los eventos de generación de tokens dejan entrar temprano a los compradores. Muchos proyectos de las olas de ICO pasadas fracasaron o eran estafas.',
      'Según la ley canadiense, una venta de tokens puede ser una oferta de valores. Desconfía de los rendimientos garantizados, de la presión para comprar antes de una fecha límite y de los equipos que no puedes identificar.',
    ],
    matches: ['ICO', 'ICOs', 'oferta inicial de monedas', 'preventa', 'preventas', 'venta de tokens', 'ventas de tokens'],
  },
  'crypto-lending': {
    term: 'Préstamos cripto',
    short: 'Prestar tus criptomonedas a una plataforma o protocolo a cambio de intereses, o pedir prestado dejando cripto como garantía.',
    body: [
      'Los prestamistas centralizados guardan tus monedas y las prestan a otros; varios grandes quebraron en 2022 y sus clientes esperaron años para recuperar parte de sus fondos. Los préstamos DeFi usan contratos inteligentes y liquidan los préstamos automáticamente.',
      'Las criptomonedas prestadas no están aseguradas. Un préstamo respaldado por cripto puede liquidarse si los precios caen.',
    ],
    matches: ['préstamos cripto', 'préstamo cripto', 'préstamo respaldado por cripto', 'préstamos respaldados por cripto', 'plataforma de préstamos', 'plataformas de préstamos'],
  },
};
