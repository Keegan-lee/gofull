import type { GlossaryTranslations } from '@gofull/blog/lib/glossary';

/** Glossaire crypto en français canadien. Mêmes règles que l’anglais : information générale, aucun prix ni rendement. */
export const fr: GlossaryTranslations = {
  'adjusted-cost-base': {
    term: 'Prix de base rajusté (PBR)',
    short: 'Ce que vous avez payé en moyenne pour chaque actif crypto, frais compris. Au Canada, il sert à calculer le gain ou la perte quand vous vendez, échangez ou dépensez.',
    body: [
      'Vous tenez un PBR distinct pour chaque actif : un pour votre bitcoin, un pour votre ether, et ainsi de suite. Chaque achat le modifie. Quand vous disposez d’une partie, vous comparez ce que vous avez reçu au PBR de la quantité cédée.',
      'Notez chaque achat, vente, échange et dépense avec la date, la quantité, la valeur en dollars et les frais. Échanger une cryptomonnaie contre une autre compte comme une disposition de la première. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['prix de base rajusté', 'PBR'],
  },
  airdrop: {
    term: 'Airdrop (largage)',
    short: 'Des jetons gratuits envoyés à des portefeuilles, en général pour promouvoir un nouveau projet ou récompenser les premiers utilisateurs.',
    body: [
      'Certains airdrops sont légitimes, d’autres sont des appâts. Un jeton qui apparaît dans votre portefeuille sans que vous l’ayez demandé, avec un lien pour en « réclamer » davantage, est souvent une arnaque qui vous fait signer une autorisation dangereuse.',
      'Les jetons reçus par airdrop peuvent être imposables comme un revenu. Consultez les directives actuelles de l’ARC.',
    ],
    matches: ['airdrop', 'airdrops', 'largage'],
  },
  altcoin: {
    term: 'Altcoin',
    short: 'Toute cryptomonnaie autre que le bitcoin.',
    body: [
      'L’ether, le SOL et des milliers de plus petites cryptomonnaies sont des altcoins. Ils vont de grands réseaux comptant beaucoup d’utilisateurs à des projets presque sans usage ni liquidité.',
      'Les petits altcoins peuvent perdre la plus grande partie de leur valeur rapidement. Le prix des cryptos peut chuter rapidement et vous pouvez perdre de l’argent.',
    ],
    matches: ['altcoin', 'altcoins'],
  },
  bitcoin: {
    term: 'Bitcoin',
    short: 'La première cryptomonnaie, lancée en 2009, avec une offre plafonnée à un peu moins de 21 millions d’unités.',
    body: [
      'Le bitcoin fonctionne sur son propre réseau, sécurisé par la preuve de travail. La plupart des gens s’en servent comme épargne ou pour payer, plutôt que pour faire tourner des applications.',
      'Si seul le bitcoin vous intéresse, notre site frère GoFullBitcoin le couvre en profondeur.',
    ],
    matches: ['bitcoin', 'BTC'],
  },
  blockchain: {
    term: 'Chaîne de blocs (blockchain)',
    short: 'Un registre partagé de transactions, tenu en blocs liés par de nombreux ordinateurs, pour qu’aucune entreprise ne le contrôle seule.',
    body: [
      'Chaque réseau crypto a sa propre chaîne de blocs et ses propres règles. Bitcoin, Ethereum et Solana sont des chaînes distinctes, et les jetons ne peuvent pas passer de l’une à l’autre sans un pont ou une plateforme d’échange.',
      'La plupart des chaînes de blocs sont publiques : tout le monde peut voir les montants et les adresses d’une transaction, mais pas les noms derrière.',
    ],
    matches: ['chaîne de blocs', 'chaînes de blocs', 'blockchain', 'blockchains'],
  },
  bridge: {
    term: 'Pont (bridge)',
    short: 'Un service qui fait passer des jetons d’une chaîne de blocs à une autre, en général en les bloquant d’un côté et en émettant une copie de l’autre.',
    body: [
      'Les ponts permettent d’utiliser des actifs sur un autre réseau, par exemple déplacer des USDC d’Ethereum vers une couche 2. La copie ne vaut que ce que vaut le pont qui la garantit.',
      'Les ponts ont souvent été la cible de piratages. Utilisez des ponts connus, commencez par un petit montant et vérifiez que vous êtes sur le bon site.',
    ],
    matches: ['pont', 'ponts', 'bridge'],
  },
  'capital-gain': {
    term: 'Gain en capital',
    short: 'Le profit réalisé quand vous disposez d’une crypto pour plus que son prix de base rajusté. La perte en capital est l’inverse.',
    body: [
      'Au Canada, l’ARC traite généralement la crypto comme un bien. La vendre, l’échanger ou la dépenser crée habituellement un gain ou une perte en capital, et une partie du gain est imposable. Si vous faites du commerce comme une entreprise, l’ARC peut plutôt le traiter comme un revenu d’entreprise.',
      'Les pertes en capital peuvent compenser les gains en capital. Les règles changent : consultez les directives actuelles de l’ARC ou un fiscaliste. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['gain en capital', 'gains en capital', 'perte en capital', 'pertes en capital'],
  },
  exchange: {
    term: 'Plateforme d’échange',
    short: 'Une entreprise où vous achetez, vendez et échangez des cryptos contre des dollars, et qui les garde pour vous jusqu’à ce que vous les retiriez.',
    body: [
      'Pour utiliser une plateforme au Canada, vous ouvrez un compte, faites vérifier votre identité et ajoutez de l’argent. Choisissez-en une inscrite auprès du CANAFE et, le cas échéant, auprès des autorités canadiennes en valeurs mobilières.',
      'Tant que vos cryptos restent sur une plateforme, elles sont en garde chez un tiers. Beaucoup de gens retirent leurs avoirs à long terme vers leur propre portefeuille.',
    ],
    matches: ['plateforme d’échange', 'plateformes d’échange', 'plateforme d\'échange', 'plateformes d\'échange', 'bourse crypto', 'plateforme de négociation'],
  },
  'cold-storage': {
    term: 'Stockage à froid',
    short: 'Garder les clés de vos cryptos sur un appareil qui ne se connecte jamais à Internet.',
    body: [
      'Le portefeuille matériel est la forme la plus courante de stockage à froid. Il signe les transactions sur l’appareil, si bien que les clés ne sont jamais exposées à votre téléphone ou à votre ordinateur.',
      'Le stockage à froid convient aux avoirs que vous ne comptez pas déplacer souvent. Gardez un petit solde dans un portefeuille chaud pour l’usage quotidien.',
    ],
    matches: ['stockage à froid', 'chambre froide'],
  },
  custodial: {
    term: 'Garde par un tiers',
    short: 'Une entreprise détient les clés de vos cryptos : vous comptez sur elle pour pouvoir les retirer.',
    body: [
      'Des cryptos sur une plateforme d’échange, ou dans une application qui détient les clés, sont en garde chez un tiers. C’est pratique, mais si l’entreprise bloque les retraits, se fait pirater ou fait faillite, vous pourriez ne jamais les récupérer.',
      'Détenir vous-même les clés s’appelle l’autogarde.',
    ],
    matches: ['garde par un tiers', 'dépositaire', 'dépositaires', 'portefeuille de garde'],
  },
  'decentralized-exchange': {
    term: 'Plateforme d’échange décentralisée (DEX)',
    short: 'Une application qui échange des jetons directement depuis votre portefeuille au moyen de contrats intelligents, sans entreprise qui détient vos fonds.',
    body: [
      'Vous connectez un portefeuille en autogarde, choisissez les jetons et signez l’échange. Les prix viennent de réserves de liquidité : une grosse opération dans une petite réserve peut subir du glissement.',
      'Il n’y a ni service à la clientèle ni vérification d’identité, et n’importe qui peut lister un jeton, y compris des faux. Vérifiez l’adresse du contrat du jeton avant d’échanger.',
    ],
    matches: ['plateforme d’échange décentralisée', 'plateformes d’échange décentralisées', 'échange décentralisé', 'DEX'],
  },
  defi: {
    term: 'DeFi',
    short: 'La finance décentralisée : prêter, emprunter, échanger et obtenir des rendements au moyen de contrats intelligents plutôt que d’entreprises.',
    body: [
      'Les applications DeFi fonctionnent sur des chaînes comme Ethereum et Solana. Vous les utilisez depuis votre propre portefeuille, et les règles sont dans un code public.',
      'Le code peut avoir des bogues, les prix peuvent jouer contre vous et il n’y a pas d’assurance-dépôts. Commencez petit et comprenez chaque étape avant de signer.',
    ],
    matches: ['DeFi', 'finance décentralisée'],
  },
  disposition: {
    term: 'Disposition',
    short: 'Vendre, échanger, dépenser ou donner des cryptos. Au Canada, chacune est un événement imposable à noter.',
    body: [
      'Échanger de l’ether contre du SOL est une disposition de l’ether, même si aucun dollar ne change de mains. Payer quelque chose en crypto aussi.',
      'Déplacer des cryptos entre vos propres portefeuilles n’est pas une disposition, mais gardez une trace du transfert. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['disposition', 'dispositions', 'disposer de'],
  },
  'dollar-cost-averaging': {
    term: 'Achats périodiques (moyenne d’achat)',
    short: 'Acheter un montant fixe en dollars à intervalles réguliers, quel que soit le prix.',
    body: [
      'Au lieu d’essayer de choisir le bon jour pour acheter, vous achetez le même montant chaque semaine ou chaque mois. Beaucoup de plateformes peuvent le faire pour vous avec un achat récurrent.',
      'Vos achats sont ainsi répartis sur de nombreux prix. Cela ne garantit pas de profit et ne vous protège pas des pertes.',
    ],
    matches: ['achats périodiques', 'achat récurrent', 'achats récurrents', 'moyenne d’achat', 'DCA'],
  },
  ethereum: {
    term: 'Ethereum',
    short: 'Une chaîne de blocs qui exécute des contrats intelligents. Sa monnaie est l’ether (ETH), qui paie les frais de gaz du réseau.',
    body: [
      'Ethereum héberge de nombreux jetons, des cryptomonnaies stables et des applications DeFi. Il utilise la preuve d’enjeu : des validateurs bloquent de l’ether pour sécuriser le réseau.',
      'Les frais sur Ethereum même peuvent être élevés quand le réseau est achalandé, d’où l’usage répandu des réseaux de couche 2 construits par-dessus.',
    ],
    matches: ['ethereum', 'ether', 'ETH'],
  },
  fintrac: {
    term: 'CANAFE (FINTRAC)',
    short: 'L’agence canadienne de renseignement financier. Les entreprises crypto qui servent des Canadiens doivent s’y inscrire comme entreprises de services monétaires.',
    body: [
      'Le CANAFE, le Centre d’analyse des opérations et déclarations financières du Canada, applique les règles contre le blanchiment d’argent. Les plateformes doivent s’y inscrire, vérifier l’identité de leurs clients et déclarer certaines opérations.',
      'Avant de vous inscrire, vous pouvez vérifier si une entreprise figure au registre public des entreprises de services monétaires du CANAFE.',
    ],
    matches: ['CANAFE', 'FINTRAC'],
  },
  'gas-fee': {
    term: 'Frais de gaz',
    short: 'Les frais de réseau que vous payez pour faire une transaction ou utiliser une application sur Ethereum et les chaînes semblables.',
    body: [
      'Le gaz rémunère les validateurs qui traitent votre transaction. Il se paie dans la monnaie du réseau : il vous faut un peu d’ether sur Ethereum, ou de SOL sur Solana, même pour déplacer une cryptomonnaie stable.',
      'Les frais montent quand le réseau est achalandé. Les réseaux de couche 2 coûtent en général beaucoup moins cher.',
    ],
    matches: ['frais de gaz', 'frais de réseau', 'frais de transaction'],
  },
  'hardware-wallet': {
    term: 'Portefeuille matériel',
    short: 'Un petit appareil qui garde vos clés crypto hors ligne et signe les transactions sur l’appareil même.',
    body: [
      'Vous le branchez à une application pour voir vos soldes et préparer des transactions, puis vous confirmez chacune sur l’écran de l’appareil. Vérifiez qu’il prend en charge chaque réseau que vous comptez utiliser.',
      'Achetez-le directement du fabricant, configurez-le vous-même et notez la phrase de récupération. Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre vos cryptos.',
    ],
    matches: ['portefeuille matériel', 'portefeuilles matériels', 'appareil de signature'],
  },
  'hot-wallet': {
    term: 'Portefeuille chaud',
    short: 'Une application ou une extension de navigateur connectée à Internet, pratique pour de petits montants et pour utiliser des applications.',
    body: [
      'Les portefeuilles chauds sont gratuits, vous laissent détenir vos propres clés et se connectent aux applications DeFi. Comme ils sont en ligne, ils sont plus exposés aux logiciels malveillants, à l’hameçonnage et aux autorisations dangereuses.',
      'Une configuration courante : un portefeuille chaud pour le quotidien et un portefeuille matériel pour le reste.',
    ],
    matches: ['portefeuille chaud', 'portefeuilles chauds', 'portefeuille logiciel', 'portefeuille mobile', 'extension de portefeuille'],
  },
  'know-your-customer': {
    term: 'Vérification d’identité (KYC)',
    short: 'Les vérifications d’identité qu’une plateforme doit faire avant que vous puissiez acheter, comme une pièce d’identité avec photo et une preuve d’adresse.',
    body: [
      'Les plateformes canadiennes doivent confirmer votre identité selon les règles du CANAFE. En général : une photo de votre pièce d’identité, un égoportrait et parfois une preuve d’adresse ou de la provenance de vos fonds.',
      'Votre identité est ensuite liée à ce que vous achetez et aux adresses vers lesquelles vous retirez.',
    ],
    matches: ['KYC', 'vérification d’identité', 'connaissance du client'],
  },
  'layer-2': {
    term: 'Couche 2',
    short: 'Un réseau construit par-dessus une chaîne de blocs pour rendre les transactions moins chères et plus rapides, tout en s’appuyant sur la chaîne principale pour la sécurité.',
    body: [
      'Arbitrum, Optimism et Base sont des réseaux de couche 2 pour Ethereum. Le Lightning Network est une couche 2 pour Bitcoin.',
      'Les jetons sur une couche 2 sont sur un autre réseau que les mêmes jetons sur la chaîne principale. Quand vous retirez d’une plateforme, choisissez le réseau qu’attend votre portefeuille.',
    ],
    matches: ['couche 2', 'couches 2', 'layer 2', 'L2', 'rollup', 'rollups'],
  },
  'limit-order': {
    term: 'Ordre à cours limité',
    short: 'Un ordre d’achat ou de vente exécuté seulement au prix que vous fixez ou à un meilleur prix.',
    body: [
      'Un ordre à cours limité attend que le marché atteigne votre prix. Il peut être exécuté en partie, en entier ou pas du tout.',
      'Sur beaucoup de plateformes, les ordres à cours limité paient des frais plus bas que les ordres au marché.',
    ],
    matches: ['ordre à cours limité', 'ordres à cours limité', 'ordre limite', 'ordres limites'],
  },
  liquidity: {
    term: 'Liquidité',
    short: 'La facilité avec laquelle on peut acheter ou vendre un actif sans faire bouger son prix.',
    body: [
      'Les grandes cryptomonnaies sur les grosses plateformes ont en général une liquidité profonde. Un petit jeton peut avoir si peu d’acheteurs qu’une vente modeste fait chuter son prix.',
      'Sur une plateforme décentralisée, la liquidité est dans des réserves financées par des utilisateurs, qui touchent une part des frais en échange.',
    ],
    matches: ['liquidité', 'réserve de liquidité', 'réserves de liquidité'],
  },
  'market-cap': {
    term: 'Capitalisation boursière',
    short: 'Le prix d’une cryptomonnaie multiplié par le nombre d’unités en circulation.',
    body: [
      'La capitalisation donne une idée approximative de la taille, mais quelques échanges peuvent faire bouger le prix d’une cryptomonnaie peu négociée, et donc sa capitalisation.',
      'Ce n’est pas de l’argent que quelqu’un a investi, et cela ne dit rien sur l’utilité ou la sécurité d’un projet.',
    ],
    matches: ['capitalisation boursière', 'capitalisation'],
  },
  'market-order': {
    term: 'Ordre au marché',
    short: 'Un ordre d’achat ou de vente exécuté tout de suite au meilleur prix disponible.',
    body: [
      'Un ordre au marché est exécuté immédiatement, mais vous prenez ce que le carnet d’ordres offre à ce moment-là, ce qui peut être pire que le prix affiché lors d’une journée agitée.',
      'Les boutons « Acheter » simples de beaucoup d’applications passent des ordres au marché et ajoutent souvent un écart en plus des frais.',
    ],
    matches: ['ordre au marché', 'ordres au marché'],
  },
  memo: {
    term: 'Mémo ou étiquette de destination',
    short: 'Un code supplémentaire que certains réseaux et plateformes exigent avec un dépôt pour qu’il arrive au bon compte.',
    body: [
      'Des réseaux comme XRP Ledger et Stellar, et certaines adresses de dépôt de plateformes, partagent une seule adresse entre de nombreux clients. Le mémo ou l’étiquette indique à la plateforme que le dépôt est le vôtre.',
      'Si l’écran de dépôt affiche un mémo ou une étiquette, inscrivez-le exactement. Sans lui, récupérer les fonds peut prendre des semaines ou échouer.',
    ],
    matches: ['mémo', 'mémos', 'étiquette de destination', 'destination tag'],
  },
  network: {
    term: 'Réseau',
    short: 'La chaîne de blocs sur laquelle voyage un transfert. Envoyer un jeton sur le mauvais réseau peut le faire perdre.',
    body: [
      'Les USDC, par exemple, existent sur Ethereum, Solana et plusieurs réseaux de couche 2. Quand vous retirez d’une plateforme, elle vous demande quel réseau utiliser, et le portefeuille qui reçoit doit prendre en charge le même.',
      'Envoyez d’abord un petit montant d’essai chaque fois que vous utilisez une nouvelle adresse ou un nouveau réseau.',
    ],
    matches: ['mauvais réseau', 'réseau de retrait', 'réseau de dépôt'],
  },
  nft: {
    term: 'NFT (jeton non fongible)',
    short: 'Un jeton unique sur une chaîne de blocs qui pointe vers une œuvre, un billet ou un autre objet.',
    body: [
      'Posséder un NFT, c’est contrôler le jeton. Cela ne vous donne pas toujours le droit d’auteur ni le fichier lui-même, souvent stocké ailleurs.',
      'Beaucoup de NFT n’ont presque pas de marché de revente. Les fausses collections et les liens d’hameçonnage sont courants.',
    ],
    matches: ['NFT', 'jeton non fongible', 'jetons non fongibles'],
  },
  phishing: {
    term: 'Hameçonnage',
    short: 'De faux sites, messages et agents de soutien qui vous poussent à révéler votre phrase de récupération ou à signer une transaction dangereuse.',
    body: [
      'Les pièges courants : des copies de sites de portefeuilles, de faux airdrops et des comptes de « soutien » qui vous écrivent en premier. Aucune vraie entreprise ne vous demandera jamais votre phrase de récupération.',
      'Ajoutez à vos favoris les sites que vous utilisez, lisez ce que vous signez et ne tapez jamais votre phrase de récupération dans un site Web.',
    ],
    matches: ['hameçonnage', 'phishing', 'site d’hameçonnage', 'lien d’hameçonnage'],
  },
  'private-key': {
    term: 'Clé privée',
    short: 'Le secret qui permet de déplacer des cryptos. Qui la possède contrôle les fonds.',
    body: [
      'Votre portefeuille crée les clés privées à partir de votre phrase de récupération et s’en sert pour signer les transactions. Vous sauvegardez la phrase, pas chaque clé.',
      'Ne partagez jamais une clé ni une phrase de récupération. Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre vos cryptos.',
    ],
    matches: ['clé privée', 'clés privées'],
  },
  'proof-of-stake': {
    term: 'Preuve d’enjeu',
    short: 'Une façon de sécuriser une chaîne de blocs où des validateurs bloquent des jetons et peuvent en perdre une partie s’ils enfreignent les règles.',
    body: [
      'Ethereum et Solana utilisent la preuve d’enjeu. Les validateurs sont choisis pour ajouter des blocs en proportion de ce qu’ils ont mis en jeu, et touchent des récompenses s’ils le font honnêtement.',
      'Elle consomme beaucoup moins d’énergie que la preuve de travail, avec d’autres compromis sur la répartition de l’enjeu entre détenteurs.',
    ],
    matches: ['preuve d’enjeu', 'preuve de participation', 'proof of stake'],
  },
  'proof-of-work': {
    term: 'Preuve de travail',
    short: 'Une façon de sécuriser une chaîne de blocs où des mineurs dépensent de l’énergie de calcul pour ajouter des blocs. Bitcoin l’utilise.',
    body: [
      'Comme chaque bloc coûte de l’énergie à produire, réécrire des blocs passés voudrait dire refaire ce travail plus vite que le reste du réseau, ce qui rend le registre coûteux à attaquer.',
      'Les mineurs reçoivent de nouvelles unités et des frais pour chaque bloc ajouté.',
    ],
    matches: ['preuve de travail', 'proof of work'],
  },
  'public-key': {
    term: 'Clé publique',
    short: 'La moitié partageable d’une paire de clés. Votre portefeuille s’en sert pour créer les adresses où l’on vous envoie des cryptos.',
    body: [
      'Une clé publique est dérivée d’une clé privée, mais on ne peut pas retrouver la clé privée à partir d’elle.',
      'Partager une adresse est sans danger. Elle montre ce qui y a été envoyé, mais ne permet pas de dépenser.',
    ],
    matches: ['clé publique', 'clés publiques'],
  },
  'recovery-phrase': {
    term: 'Phrase de récupération',
    short: 'Une liste de 12 ou 24 mots qui peut restaurer votre portefeuille et tout ce qu’il contient. On l’appelle aussi phrase secrète.',
    body: [
      'Votre portefeuille affiche les mots une seule fois, à la configuration. Notez-les dans l’ordre, sur papier ou sur métal, et rangez-les dans un endroit sûr et privé. Quiconque les voit peut prendre vos cryptos.',
      'Ne les photographiez jamais, ne les stockez pas dans le nuage et ne les tapez jamais dans un site Web. Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre vos cryptos.',
    ],
    matches: ['phrase de récupération', 'phrases de récupération', 'mots de récupération', 'phrase secrète', 'phrase mnémonique'],
  },
  'self-custody': {
    term: 'Autogarde',
    short: 'Détenir les clés de vos cryptos dans un portefeuille que vous contrôlez, au lieu de les laisser à une entreprise.',
    body: [
      'En autogarde, personne ne peut geler vos fonds à votre place, et vous pouvez utiliser directement les applications DeFi. La responsabilité vous revient aussi : aucun service ne peut réinitialiser une clé perdue.',
      'Commencez avec un petit montant, exercez-vous à restaurer à partir de votre phrase de récupération, puis transférez davantage. Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre vos cryptos.',
    ],
    matches: ['autogarde', 'auto-garde', 'autodétention', 'non dépositaire'],
  },
  slippage: {
    term: 'Glissement (slippage)',
    short: 'L’écart entre le prix attendu pour une opération et le prix obtenu.',
    body: [
      'Le glissement survient quand le prix bouge avant l’exécution de votre ordre, ou quand votre ordre est gros par rapport à la liquidité disponible.',
      'Les plateformes décentralisées vous laissent fixer un glissement maximal. Un réglage très élevé peut vous exposer à un prix bien pire.',
    ],
    matches: ['glissement', 'slippage'],
  },
  'smart-contract': {
    term: 'Contrat intelligent',
    short: 'Un programme sur une chaîne de blocs qui s’exécute exactement comme il est écrit, par exemple un jeton, une réserve d’échange ou une application de prêt.',
    body: [
      'Les contrats intelligents permettent aux applications de fonctionner sans entreprise au milieu. Une fois déployés, beaucoup ne peuvent plus être modifiés : les bogues peuvent coûter cher.',
      'Interagir avec un contrat veut dire signer une transaction depuis votre portefeuille. Lisez ce que vous autorisez avant de signer.',
    ],
    matches: ['contrat intelligent', 'contrats intelligents', 'adresse du contrat'],
  },
  solana: {
    term: 'Solana',
    short: 'Une chaîne de blocs rapide, à faibles frais, en preuve d’enjeu. Sa monnaie est le SOL.',
    body: [
      'Solana héberge des jetons, des cryptomonnaies stables et des applications DeFi, et utilise ses propres portefeuilles et son propre format d’adresse. Il vous faut un peu de SOL pour payer les frais, même pour déplacer d’autres jetons.',
      'Les jetons sur Solana ne peuvent pas être envoyés à une adresse Ethereum, et inversement. Vérifiez le réseau à chaque transfert.',
    ],
    matches: ['solana', 'SOL'],
  },
  spread: {
    term: 'Écart (spread)',
    short: 'La différence entre le prix d’achat et le prix de vente au même moment.',
    body: [
      'Certaines applications annoncent peu ou pas de frais, mais intègrent leur marge dans l’écart. Comparez le prix proposé au prix du marché pour voir le coût réel.',
      'Un écart large vous coûte à l’achat, puis encore à la vente.',
    ],
    matches: ['l’écart', 'écart acheteur-vendeur', 'spread'],
  },
  stablecoin: {
    term: 'Cryptomonnaie stable (stablecoin)',
    short: 'Un jeton conçu pour garder une valeur stable, en général un dollar américain ou canadien.',
    body: [
      'La plupart des cryptomonnaies stables, comme l’USDC, sont garanties par des liquidités et des titres d’État à court terme détenus par l’émetteur. On s’en sert pour déplacer des dollars entre plateformes et applications, ou pour sortir de cryptomonnaies plus volatiles.',
      'Une cryptomonnaie stable n’est fiable qu’autant que son émetteur et ses réserves, et elle peut s’échanger sous sa cible. Ce n’est pas un dépôt bancaire et elle n’est pas couverte par l’assurance-dépôts.',
    ],
    matches: ['cryptomonnaie stable', 'cryptomonnaies stables', 'stablecoin', 'stablecoins'],
  },
  staking: {
    term: 'Staking (mise en jeu)',
    short: 'Bloquer des jetons pour aider à faire fonctionner un réseau en preuve d’enjeu, en échange de récompenses.',
    body: [
      'Vous pouvez faire du staking par une plateforme, par un service de staking ou en déléguant à un validateur depuis votre propre portefeuille. Les jetons mis en jeu peuvent prendre des jours ou des semaines à redevenir disponibles.',
      'Les récompenses ne sont pas garanties, et un validateur qui enfreint les règles peut perdre une partie de l’enjeu. Les récompenses peuvent être imposables comme un revenu; consultez les directives actuelles de l’ARC.',
    ],
    matches: ['staking', 'mise en jeu', 'récompenses de staking'],
  },
  'tax-software': {
    term: 'Logiciel fiscal crypto',
    short: 'Des applications qui importent l’historique de vos plateformes et portefeuilles et calculent votre prix de base rajusté et vos gains pour chaque actif.',
    body: [
      'Vous connectez vos plateformes par API ou téléversez leurs exportations, ajoutez les adresses de vos portefeuilles, et le logiciel associe les achats, les ventes et les transferts entre vos propres comptes.',
      'Vérifiez les résultats. Des transferts manquants apparaissent souvent comme de faux gains. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['logiciel fiscal', 'logiciels fiscaux', 'logiciel fiscal crypto', 'outil fiscal'],
  },
  token: {
    term: 'Jeton',
    short: 'Un actif crypto qui vit sur une autre chaîne de blocs, comme l’USDC sur Ethereum, au lieu de faire tourner son propre réseau.',
    body: [
      'N’importe qui peut créer un jeton avec un contrat intelligent, et un jeton peut copier le nom et le logo d’un vrai projet. C’est l’adresse du contrat qui identifie le vrai.',
      'Le bitcoin, l’ether et le SOL paient les frais sur leurs propres réseaux. Les jetons utilisent ces réseaux et ont besoin de la monnaie native pour les frais.',
    ],
    matches: ['jeton', 'jetons'],
  },
  'token-approval': {
    term: 'Autorisation de jeton',
    short: 'La permission que vous donnez à un contrat intelligent de déplacer un jeton depuis votre portefeuille, souvent nécessaire avant un échange.',
    body: [
      'Les autorisations peuvent viser un montant exact ou être illimitées. Une autorisation illimitée donnée à un contrat malveillant ou piraté lui permet de vider ce jeton plus tard sans redemander.',
      'N’autorisez que ce dont vous avez besoin, et révoquez les anciennes autorisations avec un outil de révocation ou dans les réglages de votre portefeuille.',
    ],
    matches: ['autorisation de jeton', 'autorisations de jeton', 'autorisation illimitée', 'autorisations illimitées'],
  },
  usdc: {
    term: 'USDC',
    short: 'Une cryptomonnaie stable en dollars américains émise par Circle, garantie par des liquidités et des titres à court terme du gouvernement américain.',
    body: [
      'L’USDC existe sur de nombreux réseaux, dont Ethereum, Solana et plusieurs couches 2. Quand vous en envoyez, le réseau compte autant que l’adresse.',
      'Comme toute cryptomonnaie stable, elle dépend de son émetteur et de ses réserves, et n’est pas couverte par l’assurance-dépôts.',
    ],
    matches: ['USDC'],
  },
  validator: {
    term: 'Validateur',
    short: 'Un ordinateur qui met des jetons en jeu pour vérifier les transactions et ajouter des blocs sur un réseau en preuve d’enjeu.',
    body: [
      'Les validateurs touchent des récompenses pour un travail honnête et, sur certains réseaux, peuvent perdre une partie de leur enjeu (le « slashing ») s’ils enfreignent les règles ou se déconnectent.',
      'Quand vous déléguez ou faites du staking par un service, vous choisissez quel validateur fait ce travail pour vous.',
    ],
    matches: ['validateur', 'validateurs', 'slashing'],
  },
  volatility: {
    term: 'Volatilité',
    short: 'L’ampleur et la vitesse des variations d’un prix. Le prix des cryptos peut chuter rapidement et vous pouvez perdre de l’argent.',
    body: [
      'Le prix des cryptos bouge souvent plus en une journée que bien des actions en un mois. Les petites cryptomonnaies varient en général davantage que les grandes.',
      'N’investissez que ce que vous pourriez voir chuter fortement, et prévoyez les baisses avant qu’elles arrivent.',
    ],
    matches: ['volatilité', 'volatile', 'volatiles'],
  },
  'wallet-address': {
    term: 'Adresse de portefeuille',
    short: 'Une suite de lettres et de chiffres, ou un code QR, qui indique où vous envoyer des cryptos sur un réseau donné.',
    body: [
      'Chaque réseau a son propre format d’adresse. Une adresse Ethereum peut aussi recevoir des jetons sur les couches 2 d’Ethereum, mais une adresse Solana est différente.',
      'Les transferts ne peuvent pas être annulés. Vérifiez les premiers et les derniers caractères, confirmez le réseau et faites d’abord un essai avec un petit montant.',
    ],
    matches: ['adresse de portefeuille', 'adresses de portefeuille', 'adresse de réception', 'adresse de dépôt', 'adresses de dépôt'],
  },
  'wrapped-token': {
    term: 'Jeton encapsulé (wrapped)',
    short: 'Un jeton sur une chaîne de blocs qui représente un actif d’une autre chaîne, comme du bitcoin représenté sur Ethereum.',
    body: [
      'Les jetons encapsulés permettent d’utiliser un actif dans des applications sur une autre chaîne. L’original est détenu par un dépositaire ou un pont, et la version encapsulée n’est sûre qu’autant que celui qui le détient.',
      'L’ether encapsulé (WETH) est un cas à part : une version jeton de l’ether sur Ethereum même, utilisée par certaines applications.',
    ],
    matches: ['jeton encapsulé', 'jetons encapsulés', 'WBTC', 'WETH', 'bitcoin encapsulé', 'ether encapsulé'],
  },
  cryptocurrency: {
    term: 'Cryptomonnaie',
    short: 'De l’argent numérique qui fonctionne sur une chaîne de blocs plutôt que par une banque, la propriété étant prouvée par des clés cryptographiques.',
    body: [
      'Le bitcoin a été la première cryptomonnaie. Des milliers ont suivi, des grands réseaux comme Ethereum et Solana aux petits jetons presque sans usage. Chacune suit ses propres règles, fixées par un logiciel plutôt que par une banque centrale.',
      'Qui détient les clés privées contrôle les fonds : une clé perdue ou un paiement à un fraudeur ne peut généralement pas être annulé. Les prix peuvent chuter rapidement et vous pouvez perdre de l’argent.',
    ],
    matches: ['cryptomonnaie', 'cryptomonnaies', 'cryptoactif', 'cryptoactifs', 'actif numérique', 'actifs numériques'],
  },
  'crypto-wallet': {
    term: 'Portefeuille crypto',
    short: 'Une application ou un appareil qui détient les clés de vos cryptos et vous permet d’envoyer, de recevoir et de consulter votre solde.',
    body: [
      'Le portefeuille ne contient pas les jetons : ils restent sur la chaîne de blocs. Il contient les clés qui prouvent qu’ils sont à vous. Un portefeuille chaud vit sur un téléphone ou un ordinateur, un portefeuille matériel sur un appareil distinct.',
      'À la configuration, il affiche une phrase de récupération. Notez-la hors ligne et gardez-la privée : quiconque la voit peut tout prendre dans le portefeuille.',
    ],
    matches: ['portefeuille crypto', 'portefeuilles crypto', 'application de portefeuille'],
  },
  mining: {
    term: 'Minage',
    short: 'Utiliser des ordinateurs spécialisés pour ajouter des blocs à une chaîne en preuve de travail, en échange de nouvelles unités et de frais.',
    body: [
      'Les mineurs se font concurrence pour trouver un bloc valide. Le gagnant l’ajoute à la chaîne et touche la récompense de bloc plus les frais des transactions qu’il contient. Le bitcoin est la cryptomonnaie minée la plus connue.',
      'Le minage exige aujourd’hui des machines conçues pour ça et de l’électricité bon marché. Les offres de « minage infonuagique » à rendement quotidien fixe sont une arnaque courante.',
    ],
    matches: ['minage', 'mineur', 'mineurs', 'minage crypto'],
  },
  'crypto-etf': {
    term: 'FNB crypto',
    short: 'Un fonds négocié en bourse qui détient des cryptos, ou des contrats liés à leur prix, pour vous y exposer depuis un compte de courtage.',
    body: [
      'Un FNB au comptant détient les jetons eux-mêmes; d’autres détiennent des contrats à terme. Le Canada a inscrit certains des premiers FNB de bitcoin au comptant en 2021, puis des fonds d’ether ont suivi.',
      'Vous ne détenez jamais les clés : vous ne pouvez ni retirer les jetons ni les utiliser sur une chaîne. Vous payez des frais de gestion annuels, et le prix suit quand même le marché.',
    ],
    matches: ['FNB', 'FNB crypto', 'FNB au comptant', 'fonds négocié en bourse', 'fonds négociés en bourse', 'ETF'],
  },
  memecoin: {
    term: 'Memecoin',
    short: 'Un jeton bâti autour d’une blague, d’une mascotte ou d’une tendance en ligne, en général sans produit derrière.',
    body: [
      'Les memecoins vivent de l’attention. Leur prix peut bondir sur une publication virale et s’effondrer aussi vite, et beaucoup sont lancés par des gens qui comptent vendre aux acheteurs suivants.',
      'Voyez-les comme de la spéculation. Vérifiez qui détient la majeure partie de l’offre et si le contrat permet à tout le monde de vendre, et n’investissez jamais plus que ce que vous pouvez vous permettre de perdre.',
    ],
    matches: ['memecoin', 'memecoins', 'meme coin', 'meme coins'],
  },
  tokenomics: {
    term: 'Tokenomique',
    short: 'Comment un jeton est émis et réparti : combien il en existe, qui les détient, comment les nouveaux sont libérés et à quoi ils servent.',
    body: [
      'Regardez l’offre en circulation (les jetons négociés maintenant), l’offre maximale et la valorisation entièrement diluée (FDV), qui valorise tous les jetons qui existeront un jour. Un grand écart veut dire que beaucoup de jetons restent à débloquer et à vendre.',
      'Vérifiez ce que détiennent l’équipe et les premiers investisseurs, et quand leurs jetons se débloquent. Les gros déblocages ajoutent souvent de la pression à la vente.',
    ],
    matches: ['tokenomique', 'tokenomics', 'offre en circulation', 'valorisation entièrement diluée', 'FDV', 'déblocage de jetons'],
  },
  'white-paper': {
    term: 'Livre blanc',
    short: 'Un document où un projet crypto explique ce qu’il construit, comment ça fonctionne et à quoi doit servir son jeton.',
    body: [
      'Le livre blanc de Bitcoin, publié en 2008, a donné le modèle. Un bon livre blanc décrit le problème, la conception et les risques en termes clairs.',
      'Un livre blanc est une promesse, pas une preuve. Des objectifs flous, des rendements garantis ou une offre surtout détenue par l’équipe sont des signaux d’alarme.',
    ],
    matches: ['livre blanc', 'livres blancs', 'white paper', 'whitepaper'],
  },
  hodl: {
    term: 'HODL',
    short: 'Jargon crypto pour conserver malgré les variations de prix au lieu de vendre. Né d’une faute de frappe sur « hold » dans un forum en 2013.',
    body: [
      'On le lit aujourd’hui comme « hold on for dear life » (tenir bon coûte que coûte). Il décrit une approche à long terme : acheter, garder ses jetons dans un portefeuille qu’on contrôle et ignorer les prix du jour.',
      'Conserver n’élimine pas le risque. Les prix peuvent rester bas pendant des années, et certaines cryptomonnaies ne se relèvent jamais.',
    ],
    matches: ['HODL', 'hodler', 'hodlers'],
  },
  'fomo-and-fud': {
    term: 'FOMO et FUD',
    short: 'Le FOMO est la peur de manquer quelque chose qui pousse à acheter après une hausse. Le FUD, c’est la peur, l’incertitude et le doute répandus pour faire baisser les prix.',
    body: [
      'Les deux sont des pressions émotionnelles, et les deux servent à vous vendre quelque chose. Une avalanche de publications qui vous pressent d’acheter tout de suite, ou qui annoncent la chute d’un projet, est une raison de ralentir.',
      'Un plan écrit aide : décidez combien vous achèterez, à quelle fréquence et quand vous vendriez, avant que le marché s’emballe.',
    ],
    matches: ['FOMO', 'FUD', 'peur de manquer', 'peur, incertitude et doute'],
  },
  'bull-and-bear-markets': {
    term: 'Marchés haussiers et baissiers',
    short: 'Un marché haussier est une longue période de hausse des prix; un marché baissier, une longue période de baisse.',
    body: [
      'La crypto en a connu plusieurs de chaque. Une course haussière peut donner l’impression que les gains sont faciles; un marché baissier, parfois appelé « hiver crypto », peut durer des années, et beaucoup de cryptomonnaies y ont perdu la majeure partie de leur valeur.',
      'Personne ne peut prédire le retournement de façon fiable. Acheter de petits montants au fil du temps et ne garder que ce que vous pouvez vous permettre de perdre aident à traverser les deux.',
    ],
    matches: ['marché haussier', 'marchés haussiers', 'marché baissier', 'marchés baissiers', 'course haussière', 'hiver crypto'],
  },
  'all-time-high': {
    term: 'Sommet historique (ATH)',
    short: 'Le prix le plus élevé auquel un actif s’est jamais négocié.',
    body: [
      'L’annonce d’un nouveau sommet historique attire de nouveaux acheteurs : c’est là que le FOMO est le plus fort. Beaucoup de cryptomonnaies ne sont jamais revenues au sommet atteint lors d’un cycle précédent.',
      'Un sommet passé ne dit rien de la direction du prix.',
    ],
    matches: ['sommet historique', 'sommets historiques', 'record historique', 'ATH'],
  },
  'rug-pull': {
    term: 'Rug pull (fraude de sortie)',
    short: 'Une arnaque où les responsables d’un jeton ou d’un projet prennent l’argent des investisseurs et disparaissent.',
    body: [
      'Formes courantes : l’équipe vide la réserve de liquidité, vend une grosse offre cachée ou publie un contrat qui empêche tout le monde de vendre (un « honeypot »).',
      'Signaux d’alarme : équipe anonyme, liquidité non bloquée, quelques portefeuilles qui détiennent l’essentiel de l’offre et pression pour acheter vite. N’utilisez que de l’argent que vous pouvez vous permettre de perdre.',
    ],
    matches: ['rug pull', 'rug pulls', 'fraude de sortie', 'arnaque de sortie', 'honeypot'],
  },
  'pump-and-dump': {
    term: 'Pump and dump (gonflement et vente)',
    short: 'Un stratagème où un groupe fait mousser une petite cryptomonnaie pour en gonfler le prix, puis vend aux acheteurs attirés.',
    body: [
      'Ces opérations s’organisent dans des groupes de clavardage et sur les réseaux sociaux, souvent avec des promoteurs payés. Le prix grimpe, les organisateurs vendent, et les derniers acheteurs se retrouvent avec une cryptomonnaie qui vaut bien moins.',
      'La manipulation de marché est illégale au Canada et dans bien d’autres pays. Un tuyau pour acheter une petite cryptomonnaie « avant qu’elle décolle » est un signal d’alarme.',
    ],
    matches: ['pump and dump', 'pump-and-dump', 'gonflement et vente'],
  },
  'two-factor-authentication': {
    term: 'Authentification à deux facteurs (A2F)',
    short: 'Une deuxième vérification à la connexion, comme un code d’une application ou une clé de sécurité physique, en plus de votre mot de passe.',
    body: [
      'Activez-la pour chaque plateforme et chaque compte courriel. Une application d’authentification ou une clé de sécurité matérielle est bien plus sûre que des codes par texto, qui peuvent être volés par un échange de carte SIM.',
      'Rangez vos codes de secours A2F hors ligne. Perdre votre téléphone sans eux peut vous bloquer l’accès à votre compte.',
    ],
    matches: ['authentification à deux facteurs', 'A2F', '2FA', 'application d’authentification', 'clé de sécurité', 'clés de sécurité'],
  },
  'sim-swap': {
    term: 'Échange de carte SIM',
    short: 'Une arnaque où quelqu’un convainc votre fournisseur de cellulaire de transférer votre numéro vers sa carte SIM, pour recevoir vos textos et vos appels.',
    body: [
      'Avec votre numéro, il peut réinitialiser vos mots de passe et recevoir les codes de connexion par texto, puis vider vos comptes de plateformes.',
      'Demandez à votre fournisseur un NIP de transfert ou un verrouillage de compte, et utilisez une application d’authentification ou une clé de sécurité plutôt que des codes par texto.',
    ],
    matches: ['échange de carte SIM', 'échange de SIM', 'SIM swap', 'détournement de carte SIM'],
  },
  'address-poisoning': {
    term: 'Empoisonnement d’adresse',
    short: 'Une arnaque où quelqu’un envoie une transaction minuscule depuis une adresse qui ressemble à l’une des vôtres, en espérant que vous la copiiez de votre historique.',
    body: [
      'La fausse adresse partage les premiers et les derniers caractères d’une vraie. Si vous la copiez de votre liste de transactions, votre paiement va au fraudeur et ne peut pas être annulé. Les petits dépôts inattendus s’appellent parfois des attaques par poussière.',
      'Copiez les adresses depuis la source, pas depuis votre historique, et vérifiez chaque caractère avant d’envoyer. Enregistrez les adresses de confiance dans le carnet de votre portefeuille.',
    ],
    matches: ['empoisonnement d’adresse', 'adresse empoisonnée', 'attaque par poussière', 'attaques par poussière'],
  },
  'anti-money-laundering': {
    term: 'Lutte contre le blanchiment d’argent (LBA)',
    short: 'Les lois et les vérifications qui empêchent l’argent du crime de circuler par les services financiers, y compris les plateformes crypto.',
    body: [
      'Au Canada, les plateformes crypto s’inscrivent auprès du CANAFE comme entreprises de services monétaires, vérifient l’identité de leurs clients et déclarent les opérations importantes ou douteuses. La « règle de déplacement » les oblige à transmettre les renseignements de l’expéditeur et du destinataire avec les transferts plus importants.',
      'C’est à cause de ces vérifications qu’une plateforme peut vous demander d’où vient votre argent ou retenir un retrait pour examen.',
    ],
    matches: ['LBA', 'blanchiment d’argent', 'lutte contre le blanchiment', 'règle de déplacement', 'AML'],
  },
  dao: {
    term: 'DAO (organisation autonome décentralisée)',
    short: 'Un groupe qui prend ses décisions par vote des détenteurs de jetons, avec une trésorerie détenue dans des contrats intelligents.',
    body: [
      'Les détenteurs du jeton de gouvernance proposent des changements et votent, par exemple sur l’usage de la trésorerie. Beaucoup de protocoles DeFi fonctionnent ainsi.',
      'En pratique, quelques gros détenteurs décident souvent du vote, et le statut juridique des DAO reste flou dans la plupart des pays.',
    ],
    matches: ['DAO', 'organisation autonome décentralisée', 'organisations autonomes décentralisées', 'jeton de gouvernance', 'jetons de gouvernance'],
  },
  dapp: {
    term: 'dApp (application décentralisée)',
    short: 'Une application qui fonctionne sur des contrats intelligents et que vous utilisez en connectant votre propre portefeuille.',
    body: [
      'Les plateformes d’échange décentralisées, les applications de prêt, les marchés de NFT et les jeux sont des dApps. Il n’y a en général pas de compte à ouvrir : votre portefeuille sert de connexion.',
      'Les faux sites de dApps sont une façon courante de voler des fonds. Ajoutez la vraie adresse à vos favoris et lisez chaque demande avant de l’approuver.',
    ],
    matches: ['dApp', 'dApps', 'application décentralisée', 'applications décentralisées'],
  },
  web3: {
    term: 'Web3',
    short: 'Un nom pour les applications et services bâtis sur des chaînes de blocs, où les utilisateurs détiennent leurs actifs et leur identité dans un portefeuille.',
    body: [
      'L’idée : un Web où vous possédez vos données et vos objets numériques au lieu qu’une plateforme les détienne. La DeFi, les NFT et les DAO sont souvent regroupés sous cette étiquette.',
      'Le terme sert aussi au marketing de projets qui ont peu de substance. Jugez chaque application sur ce qu’elle fait, pas sur l’étiquette.',
    ],
    matches: ['Web3', 'Web 3', 'Web 3.0'],
  },
  apy: {
    term: 'Rendement annuel (APY et APR)',
    short: 'Deux façons d’afficher un rendement annuel. L’APY inclut la capitalisation (gagner sur ses gains); l’APR, non.',
    body: [
      'Les applications de staking, de prêt et de DeFi annoncent des rendements en APY ou en APR. Le taux change en général avec le temps et est souvent versé dans le même jeton : une baisse de prix peut effacer le rendement.',
      'Des taux annoncés très élevés veulent en général dire un risque élevé : un nouveau jeton, de l’argent emprunté ou un stratagème intenable. Demandez d’où vient le rendement.',
    ],
    matches: ['APY', 'APR', 'rendement annuel', 'taux annuel', 'agriculture de rendement', 'yield farming'],
  },
  leverage: {
    term: 'Effet de levier',
    short: 'Négocier avec de l’argent emprunté pour qu’une position dépasse votre propre dépôt. Les gains et les pertes sont multipliés.',
    body: [
      'Avec un levier de 10x, une baisse de 10 % contre vous peut effacer tout votre dépôt. Les plateformes ferment automatiquement les positions à levier quand les pertes atteignent un certain seuil.',
      'La plupart des produits crypto à levier ne sont pas offerts aux investisseurs particuliers au Canada. Négocier avec levier comporte un risque élevé de tout perdre.',
    ],
    matches: ['effet de levier', 'levier', 'négociation sur marge', 'compte sur marge'],
  },
  liquidation: {
    term: 'Liquidation',
    short: 'Quand une plateforme ferme de force une position à levier ou un prêt parce que sa valeur a trop baissé pour couvrir l’argent emprunté.',
    body: [
      'Chaque opération à levier ou prêt garanti par des cryptos a un prix de liquidation. Si le marché l’atteint, votre garantie est vendue, en général avec des frais en plus, et vous en perdez la plus grande partie ou la totalité.',
      'Des mouvements de prix brusques peuvent déclencher beaucoup de liquidations d’un coup, ce qui pousse les prix encore plus loin. Moins de levier éloigne le prix de liquidation.',
    ],
    matches: ['liquidation', 'liquidations', 'liquidé', 'prix de liquidation'],
  },
  futures: {
    term: 'Contrats à terme et perpétuels',
    short: 'Des contrats qui permettent de parier sur le prix d’une cryptomonnaie sans la détenir. Les contrats perpétuels n’ont pas de date d’échéance.',
    body: [
      'Les contrats à terme se négocient en général avec levier. Les perpétuels (« perps ») utilisent un paiement de financement régulier entre acheteurs et vendeurs pour garder leur prix près du prix du marché.',
      'Ce sont des produits complexes avec un risque élevé de perte rapide et totale, et la plupart ne sont pas offerts aux investisseurs particuliers au Canada.',
    ],
    matches: ['contrat à terme', 'contrats à terme', 'contrats perpétuels', 'perpétuels', 'perps', 'taux de financement'],
  },
  'order-book': {
    term: 'Carnet d’ordres',
    short: 'La liste en direct des ordres d’achat et de vente sur une plateforme, qui montre ce que les gens paieront ou accepteront à chaque prix.',
    body: [
      'Les offres d’achat sont d’un côté, les offres de vente de l’autre. L’écart entre la meilleure offre d’achat et la meilleure offre de vente, c’est le spread.',
      'Un carnet d’ordres profond compte beaucoup d’ordres près du prix actuel : les grosses opérations font donc moins bouger le prix.',
    ],
    matches: ['carnet d’ordres', 'carnets d’ordres'],
  },
  'maker-and-taker-fees': {
    term: 'Frais de teneur et de preneur',
    short: 'Des frais de négociation qui dépendent de si votre ordre s’ajoute au carnet (teneur, ou maker) ou exécute un ordre existant (preneur, ou taker).',
    body: [
      'Un ordre à cours limité qui attend dans le carnet paie en général les frais de teneur, plus bas. Un ordre au marché exécuté tout de suite paie les frais de preneur.',
      'Comparez ensemble les frais, l’écart et les éventuels frais de dépôt ou de retrait. Certaines applications « sans frais » intègrent leur coût dans un écart plus large.',
    ],
    matches: ['frais de teneur', 'frais de preneur', 'frais maker', 'frais taker', 'frais de négociation'],
  },
  fiat: {
    term: 'Monnaie fiduciaire',
    short: 'L’argent émis par un gouvernement, comme le dollar canadien ou américain, qui n’est pas garanti par une marchandise.',
    body: [
      'En crypto, « fiduciaire » veut simplement dire l’argent ordinaire. Une rampe d’entrée est un service qui convertit des dollars en cryptos; une rampe de sortie reconvertit les cryptos en dollars.',
      'La plupart des cryptomonnaies stables visent à suivre une monnaie fiduciaire, en général le dollar américain.',
    ],
    matches: ['monnaie fiduciaire', 'monnaies fiduciaires', 'fiat', 'rampe d’entrée', 'rampe de sortie'],
  },
  'superficial-loss': {
    term: 'Perte apparente',
    short: 'Une règle fiscale canadienne qui refuse une perte en capital si vous rachetez le même actif dans les 30 jours avant ou après la vente.',
    body: [
      'Si vous vendez une crypto à perte et que vous, ou une personne affiliée, rachetez le même actif dans cette fenêtre de 61 jours et le détenez encore à la fin, la perte ne peut pas être déduite à ce moment-là. Elle s’ajoute au prix de base rajusté de ce que vous avez racheté.',
      'Planifiez vos ventes à des fins fiscales en tenant compte de cette règle. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['perte apparente', 'pertes apparentes', 'règle de la perte apparente'],
  },
  'block-explorer': {
    term: 'Explorateur de blocs',
    short: 'Un site Web qui permet à n’importe qui de consulter les transactions, les adresses et les blocs d’une chaîne de blocs publique.',
    body: [
      'Collez un identifiant de transaction ou une adresse de portefeuille pour voir si un paiement est passé, combien de confirmations il a et quels frais il a payés. Chaque chaîne a ses propres explorateurs.',
      'Une recherche peut lier votre adresse IP à l’adresse consultée. Un explorateur privé ou votre propre nœud évite ça.',
    ],
    matches: ['explorateur de blocs', 'explorateurs de blocs', 'identifiant de transaction', 'hachage de transaction', 'TXID'],
  },
  'lightning-network': {
    term: 'Lightning Network',
    short: 'Une couche bâtie sur Bitcoin pour des paiements rapides et à faibles frais, grâce à des canaux de paiement ouverts entre utilisateurs.',
    body: [
      'Les paiements Lightning se règlent en quelques secondes et peuvent coûter une fraction de cent, ce qui convient aux dépenses quotidiennes et aux petits transferts. Beaucoup de plateformes permettent maintenant de retirer du bitcoin par Lightning.',
      'Certains portefeuilles Lightning sont en garde chez un tiers, ce qui est plus simple mais veut dire qu’une entreprise détient vos fonds. Gardez vos économies plus importantes sur la chaîne, dans un portefeuille que vous contrôlez.',
    ],
    matches: ['Lightning Network', 'réseau Lightning', 'paiement Lightning', 'paiements Lightning', 'portefeuille Lightning'],
  },
  tether: {
    term: 'Tether (USDT)',
    short: 'La plus grande cryptomonnaie stable en valeur marchande, émise par Tether et conçue pour valoir un dollar américain.',
    body: [
      'L’USDT fonctionne sur plusieurs chaînes, dont Ethereum et Tron : vérifiez que vous l’envoyez sur le réseau que le destinataire prend en charge. Tether dit garantir chaque jeton par des réserves comme des bons du Trésor américain.',
      'Sa disponibilité sur les plateformes canadiennes a été limitée par les règles des autorités sur les cryptomonnaies stables. Une cryptomonnaie stable peut perdre son ancrage au dollar.',
    ],
    matches: ['Tether', 'USDT'],
  },
  'token-burn': {
    term: 'Brûlage de jetons',
    short: 'Retirer définitivement des jetons de la circulation en les envoyant à une adresse d’où personne ne peut dépenser.',
    body: [
      'Les projets brûlent des jetons pour réduire l’offre, et certains réseaux brûlent une partie de chaque frais. Ethereum, par exemple, brûle les frais de base de chaque transaction.',
      'Un brûlage ne garantit pas un prix plus élevé. Regardez combien de jetons sont encore créés et débloqués.',
    ],
    matches: ['brûlage de jetons', 'brûlage', 'jetons brûlés', 'adresse de brûlage'],
  },
  'real-world-assets': {
    term: 'Actifs du monde réel (RWA)',
    short: 'Des jetons qui représentent la propriété de choses hors du monde crypto, comme des obligations d’État, de l’immobilier ou de l’or.',
    body: [
      'Tokeniser un actif inscrit un droit sur celui-ci dans une chaîne de blocs, pour qu’il puisse être négocié et réglé en tout temps. Les fonds tokenisés de bons du Trésor américain sont la plus grande catégorie jusqu’ici.',
      'Vous comptez sur l’émetteur pour détenir l’actif réel et honorer le jeton : il y a donc un risque d’entreprise et un risque juridique en plus du risque crypto.',
    ],
    matches: ['actif du monde réel', 'actifs du monde réel', 'actifs réels', 'RWA', 'tokenisation', 'tokenisé', 'tokenisés'],
  },
  'central-bank-digital-currency': {
    term: 'Monnaie numérique de banque centrale (MNBC)',
    short: 'Une forme numérique de la monnaie d’un pays, émise et contrôlée par sa banque centrale.',
    body: [
      'Une MNBC est une créance directe sur la banque centrale, comme l’argent comptant, mais détenue de façon électronique. Ce n’est pas une cryptomonnaie : il n’y a pas de réseau ouvert et l’émetteur contrôle les règles.',
      'La Banque du Canada a étudié un dollar canadien numérique et a décidé en 2024 de ne pas aller de l’avant pour l’instant. Plusieurs autres pays en testent une.',
    ],
    matches: ['MNBC', 'monnaie numérique de banque centrale', 'monnaies numériques de banque centrale', 'dollar canadien numérique', 'CBDC'],
  },
  'proof-of-reserves': {
    term: 'Preuve de réserves',
    short: 'Une vérification de type audit qui montre qu’une plateforme détient assez de cryptos pour couvrir ce que ses clients ont déposé.',
    body: [
      'Les plateformes publient leurs adresses de portefeuille ou une preuve mathématique, et parfois un rapport d’un tiers, pour que les clients vérifient que leur solde est inclus.',
      'C’est un instantané. Elle peut ne pas montrer les dettes de la plateforme et ne prouve donc pas sa solvabilité. Retirer vers votre propre portefeuille règle la question.',
    ],
    matches: ['preuve de réserves', 'preuves de réserves'],
  },
  multisig: {
    term: 'Multisignature',
    short: 'Un portefeuille qui exige plus d’une clé pour approuver une transaction, par exemple 2 clés sur 3.',
    body: [
      'Les clés peuvent être sur différents appareils, à différents endroits ou chez différentes personnes : perdre une clé ou se la faire voler ne fait pas perdre les fonds.',
      'La multisignature demande plus de soin à configurer et à récupérer. Il vous faut le fichier de configuration du portefeuille en plus des clés : sauvegardez les deux.',
    ],
    matches: ['multisignature', 'multisig', 'multi-signature'],
  },
  'crypto-atm': {
    term: 'Guichet automatique crypto',
    short: 'Une borne qui vend des cryptos contre de l’argent comptant ou une carte de débit, et parfois les rachète.',
    body: [
      'Les guichets crypto sont rapides, mais leurs frais et leurs taux de change sont en général bien plus élevés que ceux d’une plateforme en ligne. Au Canada, les exploitants doivent s’inscrire auprès du CANAFE.',
      'Les fraudeurs demandent souvent à leurs victimes de déposer de l’argent comptant dans un guichet crypto, en se faisant passer pour la police, l’ARC ou un partenaire amoureux. Aucun vrai organisme ne demande un paiement de cette façon.',
    ],
    matches: ['guichet automatique crypto', 'guichets automatiques crypto', 'guichet crypto', 'guichets crypto', 'guichet bitcoin', 'GAB bitcoin'],
  },
  satoshi: {
    term: 'Satoshi (sat)',
    short: 'La plus petite unité du bitcoin : un cent-millionième de bitcoin.',
    body: [
      'Un bitcoin compte 100 000 000 de satoshis, ou sats. Les portefeuilles et les applications Lightning affichent souvent les soldes et les frais en sats, parce que les chiffres sont plus faciles à lire.',
      'L’unité doit son nom à Satoshi Nakamoto, le créateur pseudonyme de Bitcoin.',
    ],
    matches: ['satoshi', 'satoshis', 'sats', 'Satoshi Nakamoto'],
  },
  'initial-coin-offering': {
    term: 'Première émission de jetons (ICO)',
    short: 'La vente d’un nouveau jeton au public, en général avant le lancement du projet, pour amasser des fonds.',
    body: [
      'Les ICO, les préventes et les événements de génération de jetons font entrer les acheteurs tôt. Beaucoup de projets des vagues d’ICO passées ont échoué ou étaient des arnaques.',
      'Selon le droit canadien, une vente de jetons peut être un placement de valeurs mobilières. Méfiez-vous des rendements garantis, de la pression pour acheter avant une échéance et des équipes que vous ne pouvez pas identifier.',
    ],
    matches: ['ICO', 'première émission de jetons', 'prévente', 'préventes', 'vente de jetons', 'ventes de jetons'],
  },
  'crypto-lending': {
    term: 'Prêt crypto',
    short: 'Prêter vos cryptos à une plateforme ou à un protocole contre des intérêts, ou emprunter en donnant des cryptos en garantie.',
    body: [
      'Les prêteurs centralisés détiennent vos jetons et les prêtent à leur tour; plusieurs grands prêteurs se sont effondrés en 2022 et leurs clients ont attendu des années pour récupérer une partie de leurs fonds. Le prêt DeFi utilise des contrats intelligents et liquide les prêts automatiquement.',
      'Les cryptos prêtées ne sont pas assurées. Un emprunt garanti par des cryptos peut être liquidé si les prix baissent.',
    ],
    matches: ['prêt crypto', 'prêts crypto', 'prêt garanti par des cryptos', 'plateforme de prêt', 'plateformes de prêt'],
  },
};
