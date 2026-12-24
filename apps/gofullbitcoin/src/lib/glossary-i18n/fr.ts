import type { GlossaryTranslations } from '@gofull/blog/lib/glossary';

/** Glossaire bitcoin en français canadien. Bitcoin seulement. Information générale : aucun prix ni rendement. */
export const fr: GlossaryTranslations = {
  'adjusted-cost-base': {
    term: 'Prix de base rajusté (PBR)',
    short: 'Ce que votre bitcoin vous a coûté en moyenne, frais compris. Au Canada, il sert à calculer le gain ou la perte quand vous vendez, échangez ou dépensez du bitcoin.',
    body: [
      'Votre prix de base rajusté est le total payé pour tout le bitcoin que vous détenez, frais de négociation compris, réparti sur ce bitcoin. Chaque nouvel achat le modifie. Quand vous disposez d’une partie de votre bitcoin, vous comparez ce que vous avez reçu au PBR de la quantité cédée.',
      'Notez chaque achat, vente et dépense avec la date, la quantité de bitcoin, la valeur en dollars et les frais. Sans ces données, vous ne pouvez pas calculer votre PBR. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['prix de base rajusté', 'PBR'],
  },
  'bitcoin-address': {
    term: 'Adresse bitcoin',
    short: 'Une suite de lettres et de chiffres, ou un code QR, qui indique où vous envoyer du bitcoin.',
    body: [
      'Votre portefeuille crée des adresses à partir de vos clés. La plupart des portefeuilles récents vous donnent une nouvelle adresse à chaque réception, ce qui garde votre historique de paiements plus privé. Les adresses qui commencent par « bc1 » sont les plus courantes aujourd’hui.',
      'Du bitcoin envoyé à la mauvaise adresse ne peut pas être récupéré : vérifiez les premiers et les derniers caractères avant d’envoyer, et faites un essai avec un petit montant la première fois.',
    ],
    matches: ['adresse bitcoin', 'adresses bitcoin', 'adresse de réception', 'adresse de dépôt'],
  },
  'bitcoin-atm': {
    term: 'Guichet automatique bitcoin',
    short: 'Une borne qui vend du bitcoin contre de l’argent comptant ou une carte et l’envoie au portefeuille que vous balayez.',
    body: [
      'Les guichets bitcoin sont rapides et demandent peu de préparation, mais leurs prix comprennent en général une marge bien plus élevée que celle d’une plateforme. Au Canada, les exploitants doivent s’inscrire auprès du CANAFE et vérifier l’identité au-delà de certains montants.',
      'Les fraudeurs demandent souvent qu’on les paie par un guichet bitcoin. Aucun organisme gouvernemental, fournisseur de services publics ni banque ne vous demandera de payer ainsi.',
    ],
    matches: ['guichet automatique bitcoin', 'guichets automatiques bitcoin', 'guichet bitcoin', 'guichets bitcoin', 'GAB bitcoin'],
  },
  'bitcoin-standard': {
    term: 'Étalon bitcoin',
    short: 'Mesurer son épargne et ses projets en bitcoin plutôt qu’en dollars.',
    body: [
      'Sur un étalon bitcoin, le bitcoin devient votre unité d’épargne : vous épargnez en bitcoin, vous vous faites payer en bitcoin quand c’est possible et vous dépensez à partir de lui. C’est un choix personnel sur la façon de détenir votre argent, pas la promesse d’un résultat.',
      'Le prix du bitcoin peut chuter rapidement et vous pouvez perdre de l’argent. Y aller à fond est un engagement que vous choisissez, avec des risques à comprendre d’abord.',
    ],
    matches: ['étalon bitcoin', 'standard bitcoin'],
  },
  block: {
    term: 'Bloc',
    short: 'Un lot de transactions confirmées ajouté à la chaîne de blocs de Bitcoin, environ toutes les 10 minutes en moyenne.',
    body: [
      'Les mineurs rassemblent dans un bloc les transactions en attente du mempool et se font concurrence pour l’ajouter à la chaîne. Une fois le bloc ajouté, chaque transaction qu’il contient a sa première confirmation.',
      'Chaque bloc pointe vers le précédent, ce qui rend le registre difficile à modifier : réécrire un vieux bloc obligerait à refaire le travail de tous les blocs suivants.',
    ],
    matches: ['bloc', 'blocs'],
  },
  'block-explorer': {
    term: 'Explorateur de blocs',
    short: 'Un site Web qui permet de consulter n’importe quelle transaction, adresse ou bloc Bitcoin.',
    body: [
      'Collez un identifiant de transaction dans un explorateur de blocs pour voir si elle est confirmée, quels frais elle a payés et où est allé le bitcoin. Les explorateurs affichent aussi les taux de frais actuels.',
      'Chercher vos propres adresses sur un explorateur public indique à ce site les adresses qui vous intéressent. Faire tourner votre propre nœud, ou un explorateur branché dessus, évite ça.',
    ],
    matches: ['explorateur de blocs', 'explorateurs de blocs'],
  },
  blockchain: {
    term: 'Chaîne de blocs (blockchain)',
    short: 'Le registre partagé de toutes les transactions Bitcoin, tenu sous forme de chaîne de blocs par des milliers d’ordinateurs.',
    body: [
      'Chaque nœud complet garde sa propre copie de la chaîne de blocs et vérifie chaque nouveau bloc selon les règles. Aucune entreprise ne la possède ni ne la modifie.',
      'Comme le registre est public, tout le monde peut voir les montants et les adresses d’une transaction, mais pas les noms derrière.',
    ],
    matches: ['chaîne de blocs', 'blockchain'],
  },
  'capital-gain': {
    term: 'Gain en capital',
    short: 'Le profit réalisé quand vous disposez de bitcoin pour plus que son prix de base rajusté. La perte en capital est l’inverse.',
    body: [
      'Au Canada, l’ARC traite généralement le bitcoin comme un bien. Quand vous le vendez, l’échangez ou le dépensez, l’écart entre ce que vous recevez et votre prix de base rajusté est habituellement un gain ou une perte en capital, et une partie du gain est imposable. Si vous en faites le commerce comme une entreprise, l’ARC peut plutôt le traiter comme un revenu d’entreprise.',
      'Les pertes en capital peuvent compenser les gains en capital. Les règles changent : consultez les directives actuelles de l’ARC ou un fiscaliste. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['gain en capital', 'gains en capital', 'perte en capital', 'pertes en capital'],
  },
  'cold-storage': {
    term: 'Stockage à froid',
    short: 'Garder les clés de votre bitcoin sur un appareil qui ne se connecte jamais à Internet.',
    body: [
      'Le portefeuille matériel est la façon la plus courante de garder du bitcoin à froid. Les clés restent sur l’appareil, qui signe les transactions sans les exposer à votre téléphone ou à votre ordinateur.',
      'Le stockage à froid convient à l’épargne que vous ne comptez pas dépenser bientôt. Gardez plutôt un petit solde de dépenses dans un portefeuille chaud.',
    ],
    matches: ['stockage à froid', 'chambre froide'],
  },
  confirmations: {
    term: 'Confirmations',
    short: 'Le nombre de blocs ajoutés depuis l’inclusion de votre transaction. Plus il y a de confirmations, plus elle est difficile à annuler.',
    body: [
      'Une transaction a une confirmation quand elle entre dans un bloc, deux quand le bloc suivant s’ajoute par-dessus, et ainsi de suite. Beaucoup de plateformes attendent un certain nombre de confirmations avant de créditer un dépôt.',
      'Une transaction non confirmée attend encore dans le mempool. Si son taux de frais est bas, elle peut attendre longtemps quand le réseau est achalandé.',
    ],
    matches: ['confirmations', 'transaction confirmée', 'transaction non confirmée', 'transactions non confirmées'],
  },
  custodial: {
    term: 'Garde par un tiers',
    short: 'Un service détient les clés de votre bitcoin pour vous : vous comptez sur lui pour pouvoir le retirer.',
    body: [
      'Le bitcoin sur une plateforme d’échange, ou dans une application qui détient les clés, est en garde chez un tiers. C’est pratique pour acheter, mais l’entreprise contrôle le bitcoin. Si elle bloque les retraits, se fait pirater ou fait faillite, vous pourriez ne jamais le récupérer.',
      'Transférer votre bitcoin vers un portefeuille dont vous détenez les clés s’appelle l’autogarde.',
    ],
    matches: ['garde par un tiers', 'dépositaire', 'dépositaires', 'portefeuille de garde'],
  },
  'difficulty-adjustment': {
    term: 'Ajustement de la difficulté',
    short: 'Un changement automatique, tous les 2 016 blocs, qui maintient un bloc environ toutes les 10 minutes, peu importe la puissance de minage qui arrive ou qui part.',
    body: [
      'Si les blocs ont été trouvés plus vite qu’un toutes les 10 minutes en moyenne, le réseau rend le casse-tête du minage plus difficile. S’ils ont été plus lents, il le rend plus facile. Le changement survient environ toutes les deux semaines.',
      'C’est pourquoi ajouter des mineurs n’accélère pas Bitcoin et ne crée pas de bitcoin plus vite.',
    ],
    matches: ['ajustement de la difficulté', 'difficulté de minage'],
  },
  disposition: {
    term: 'Disposition',
    short: 'Vendre, échanger, dépenser ou donner du bitcoin. Au Canada, chacune est un événement imposable à noter.',
    body: [
      'Payer quelque chose en bitcoin est une disposition, tout comme le vendre contre des dollars. Chacune peut créer un gain ou une perte en capital, calculé à partir de votre prix de base rajusté.',
      'Déplacer du bitcoin entre vos propres portefeuilles n’est pas une disposition, mais gardez une trace du transfert. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['disposition', 'dispositions', 'disposer de'],
  },
  'dollar-cost-averaging': {
    term: 'Achats périodiques (moyenne d’achat)',
    short: 'Acheter pour un montant fixe en dollars de bitcoin à intervalles réguliers, quel que soit le prix.',
    body: [
      'Au lieu d’essayer de choisir le bon jour pour acheter, vous achetez le même montant chaque semaine ou chaque mois. Beaucoup de plateformes peuvent le faire pour vous avec un achat récurrent.',
      'Vos achats sont ainsi répartis sur de nombreux prix. Cela ne garantit pas de profit et ne vous protège pas des pertes.',
    ],
    matches: ['achats périodiques', 'achat récurrent', 'achats récurrents', 'moyenne d’achat', 'DCA'],
  },
  exchange: {
    term: 'Plateforme d’échange',
    short: 'Une entreprise où vous achetez et vendez du bitcoin contre des dollars.',
    body: [
      'Pour utiliser une plateforme au Canada, vous ouvrez un compte, faites vérifier votre identité et ajoutez de l’argent par virement bancaire ou autrement. Choisissez-en une inscrite auprès du CANAFE et, le cas échéant, auprès des autorités canadiennes en valeurs mobilières.',
      'Tant que votre bitcoin y reste, la plateforme le garde pour vous. Beaucoup de gens le retirent vers leur propre portefeuille après l’achat.',
    ],
    matches: ['plateforme d’échange', 'plateformes d’échange', 'plateforme d\'échange', 'plateformes d\'échange', 'plateforme bitcoin'],
  },
  'fee-rate': {
    term: 'Taux de frais',
    short: 'Ce que vous payez aux mineurs pour inclure une transaction, mesuré en sats par octet virtuel (sat/vB).',
    body: [
      'Les frais dépendent de la taille de votre transaction en octets, pas de la quantité de bitcoin envoyée. Quand beaucoup de gens envoient en même temps, les mineurs choisissent d’abord les taux de frais les plus élevés.',
      'La plupart des portefeuilles suggèrent un taux de frais pour une confirmation rapide, moyenne ou lente. Si une transaction est bloquée, certains portefeuilles permettent d’augmenter les frais.',
    ],
    matches: ['taux de frais', 'sats par vbyte', 'sat/vB', 'frais de réseau', 'frais de minage', 'frais de transaction'],
  },
  fintrac: {
    term: 'CANAFE (FINTRAC)',
    short: 'L’agence canadienne de renseignement financier. Les entreprises qui font affaire en bitcoin doivent s’y inscrire comme entreprises de services monétaires.',
    body: [
      'Le CANAFE, le Centre d’analyse des opérations et déclarations financières du Canada, applique les règles contre le blanchiment d’argent. Les plateformes et les exploitants de guichets bitcoin qui servent des Canadiens doivent s’y inscrire, vérifier l’identité de leurs clients et déclarer certaines opérations.',
      'Avant de vous inscrire, vous pouvez vérifier si une entreprise figure au registre public des entreprises de services monétaires du CANAFE.',
    ],
    matches: ['CANAFE', 'FINTRAC'],
  },
  halving: {
    term: 'Halving (réduction de moitié)',
    short: 'Tous les 210 000 blocs, environ tous les quatre ans, le nouveau bitcoin versé aux mineurs pour chaque bloc est réduit de moitié.',
    body: [
      'Les mineurs reçoivent du bitcoin nouvellement créé pour chaque bloc, plus les frais qu’il contient. Le halving réduit la part de nouveau bitcoin selon un calendrier fixe inscrit dans le code, ce qui ralentit la création de bitcoin jusqu’à ce que le plafond de l’offre soit atteint.',
      'Le calendrier est connu d’avance. Il ne fixe pas le prix et ne le prédit pas.',
    ],
    matches: ['halving', 'halvings', 'réduction de moitié'],
  },
  'hardware-wallet': {
    term: 'Portefeuille matériel',
    short: 'Un petit appareil qui garde vos clés bitcoin hors ligne et signe les transactions sur l’appareil même.',
    body: [
      'Vous branchez le portefeuille matériel à une application sur votre téléphone ou votre ordinateur pour voir votre solde et préparer des transactions, puis vous confirmez chacune sur l’écran de l’appareil. Les clés ne quittent jamais l’appareil.',
      'Achetez-le directement du fabricant, configurez-le vous-même et notez les mots de récupération qu’il affiche. Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre votre bitcoin.',
    ],
    matches: ['portefeuille matériel', 'portefeuilles matériels', 'appareil de signature'],
  },
  'hash-rate': {
    term: 'Taux de hachage',
    short: 'La puissance de calcul totale que les mineurs consacrent à Bitcoin. Un taux de hachage élevé rend le réseau plus difficile à attaquer.',
    body: [
      'Les mineurs font des billions d’essais par seconde pour trouver un bloc valide. Le taux de hachage mesure le nombre d’essais de tout le réseau.',
      'L’ajustement de la difficulté garde le rythme des blocs stable quand le taux de hachage monte ou baisse.',
    ],
    matches: ['taux de hachage', 'puissance de hachage', 'hashrate'],
  },
  'hot-wallet': {
    term: 'Portefeuille chaud',
    short: 'Une application de portefeuille sur un téléphone ou un ordinateur connecté à Internet, pratique pour les petits montants du quotidien.',
    body: [
      'Les portefeuilles chauds sont gratuits et faciles à prendre en main, et vous détenez vous-même les clés. Comme l’appareil est en ligne, ils sont plus exposés aux logiciels malveillants et au vol qu’un portefeuille matériel.',
      'Une configuration courante : un portefeuille chaud pour l’argent de dépenses et le stockage à froid pour l’épargne.',
    ],
    matches: ['portefeuille chaud', 'portefeuilles chauds', 'portefeuille mobile', 'portefeuilles mobiles', 'portefeuille logiciel'],
  },
  'know-your-customer': {
    term: 'Vérification d’identité (KYC)',
    short: 'Les vérifications d’identité qu’une plateforme doit faire avant que vous puissiez acheter, comme une pièce d’identité avec photo et une preuve d’adresse.',
    body: [
      'Les plateformes canadiennes doivent confirmer votre identité selon les règles du CANAFE. En général : une photo de votre pièce d’identité, un égoportrait et parfois une preuve d’adresse ou de la provenance de vos fonds.',
      'Votre identité est ensuite liée au bitcoin que vous achetez et aux adresses vers lesquelles vous retirez.',
    ],
    matches: ['KYC', 'vérification d’identité', 'connaissance du client'],
  },
  'lightning-network': {
    term: 'Lightning Network',
    short: 'Un réseau de paiement bâti sur Bitcoin pour des paiements rapides et à faibles frais, surtout les petits.',
    body: [
      'Les paiements Lightning passent par des canaux de paiement entre utilisateurs : la plupart n’attendent jamais de bloc. Seules l’ouverture et la fermeture d’un canal passent sur la chaîne.',
      'Beaucoup de portefeuilles gèrent maintenant Lightning pour vous. Il convient aux dépenses et aux petits montants; l’épargne à long terme reste en général sur la chaîne, en stockage à froid.',
    ],
    matches: ['Lightning Network', 'réseau Lightning', 'Lightning', 'portefeuille Lightning', 'portefeuilles Lightning', 'paiement Lightning', 'paiements Lightning'],
  },
  'limit-order': {
    term: 'Ordre à cours limité',
    short: 'Un ordre d’achat ou de vente de bitcoin exécuté seulement au prix que vous fixez ou à un meilleur prix.',
    body: [
      'Un ordre à cours limité attend que le marché atteigne votre prix. Il peut être exécuté en partie, en entier ou pas du tout.',
      'Sur beaucoup de plateformes, les ordres à cours limité paient des frais plus bas que les ordres au marché.',
    ],
    matches: ['ordre à cours limité', 'ordres à cours limité', 'ordre limite', 'ordres limites'],
  },
  'market-order': {
    term: 'Ordre au marché',
    short: 'Un ordre d’achat ou de vente de bitcoin exécuté tout de suite au meilleur prix disponible.',
    body: [
      'Un ordre au marché est exécuté immédiatement, mais vous prenez le prix que le carnet d’ordres offre à ce moment-là. Lors d’une journée agitée, il peut être pire que le prix affiché.',
      'Les boutons « Acheter » simples de beaucoup d’applications passent des ordres au marché et comprennent souvent un écart en plus des frais.',
    ],
    matches: ['ordre au marché', 'ordres au marché'],
  },
  mempool: {
    term: 'Mempool',
    short: 'La salle d’attente des transactions Bitcoin envoyées mais pas encore incluses dans un bloc.',
    body: [
      'Chaque nœud garde son propre mempool. Quand il est encombré, les mineurs choisissent d’abord les transactions aux taux de frais les plus élevés, et les autres attendent.',
      'Des sites de mempool montrent l’achalandage du réseau et le taux de frais nécessaire pour une confirmation rapide.',
    ],
    matches: ['mempool'],
  },
  mining: {
    term: 'Minage',
    short: 'Utiliser des ordinateurs pour ajouter de nouveaux blocs à Bitcoin, en échange de bitcoin nouvellement créé et de frais de transaction.',
    body: [
      'Les mineurs font la course pour résoudre un casse-tête qui demande énormément de calcul. Le premier à le résoudre ajoute le bloc suivant et touche la récompense. C’est la preuve de travail.',
      'Le minage sécurise le registre des transactions. Vous n’avez pas besoin de miner pour acheter, détenir ou utiliser du bitcoin.',
    ],
    matches: ['minage', 'mineur', 'mineurs'],
  },
  multisig: {
    term: 'Multisignature',
    short: 'Un portefeuille qui exige plus d’une clé pour dépenser, par exemple deux clés sur trois.',
    body: [
      'Avec une multisignature 2 sur 3, vous pourriez garder trois portefeuilles matériels à des endroits différents. Perdre une clé, ou se la faire voler, ne fait ni perdre ni exposer le bitcoin.',
      'La multisignature demande plus de configuration et une tenue de dossiers plus rigoureuse, y compris une sauvegarde des détails du portefeuille, pas seulement des mots de récupération.',
    ],
    matches: ['multisignature', 'multisig', 'multi-signature'],
  },
  node: {
    term: 'Nœud',
    short: 'Un ordinateur qui fait tourner le logiciel Bitcoin, garde une copie de la chaîne de blocs et vérifie chaque transaction selon les règles.',
    body: [
      'Un nœud complet vérifie tout lui-même : il n’a à faire confiance à personne pour votre solde ou les règles. Brancher votre portefeuille sur votre propre nœud garde aussi vos adresses à l’abri des serveurs de tiers.',
      'Faire tourner un nœud est facultatif. Beaucoup de gens commencent sans et en ajoutent un plus tard.',
    ],
    matches: ['nœud', 'nœuds', 'nœud complet', 'nœuds complets', 'noeud'],
  },
  'on-chain': {
    term: 'Sur la chaîne (on-chain)',
    short: 'Une transaction inscrite directement dans la chaîne de blocs de Bitcoin, par opposition à une transaction sur Lightning ou à l’intérieur d’une plateforme.',
    body: [
      'Les transactions sur la chaîne sont définitives une fois qu’elles ont assez de confirmations, et elles paient des frais selon le taux de frais.',
      'Les mouvements à l’intérieur d’un compte de plateforme ne sont que des écritures dans sa base de données, jusqu’à ce que vous retiriez sur la chaîne.',
    ],
    matches: ['sur la chaîne', 'on-chain'],
  },
  passphrase: {
    term: 'Phrase de passe',
    short: 'Un mot ou une phrase facultatif ajouté à vos mots de récupération qui ouvre un portefeuille distinct.',
    body: [
      'Avec une phrase de passe, quelqu’un qui trouve vos mots de récupération ne peut toujours pas atteindre votre bitcoin sans elle. Chaque phrase de passe différente ouvre un portefeuille différent.',
      'Si vous oubliez la phrase de passe, les mots de récupération seuls ne restaureront pas ce portefeuille. Sauvegardez-la séparément des mots.',
    ],
    matches: ['phrase de passe', '25e mot'],
  },
  'private-key': {
    term: 'Clé privée',
    short: 'Le secret qui permet de dépenser du bitcoin. Qui la possède contrôle le bitcoin.',
    body: [
      'Votre portefeuille crée les clés privées à partir de vos mots de récupération et s’en sert pour signer les transactions. Vous voyez rarement une clé elle-même; vous sauvegardez plutôt les mots de récupération.',
      'Ne tapez jamais vos mots de récupération ou vos clés dans un site Web et ne les partagez avec personne. Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre votre bitcoin.',
    ],
    matches: ['clé privée', 'clés privées'],
  },
  'proof-of-work': {
    term: 'Preuve de travail',
    short: 'La façon dont Bitcoin s’entend sur le bloc suivant : les mineurs dépensent une vraie énergie de calcul, et la chaîne qui a le plus de travail l’emporte.',
    body: [
      'Comme chaque bloc coûte de l’énergie à produire, modifier des blocs passés voudrait dire refaire tout ce travail plus vite que le reste du réseau. Ça rend le registre coûteux à attaquer.',
      'La preuve de travail décide aussi qui ajoute chaque bloc, sans que personne ne choisisse.',
    ],
    matches: ['preuve de travail', 'proof of work'],
  },
  psbt: {
    term: 'PSBT',
    short: 'Une transaction bitcoin partiellement signée : un fichier standard qui permet à une application de préparer une transaction et à un autre appareil de la signer.',
    body: [
      'Les PSBT sont la façon dont beaucoup d’applications de portefeuille travaillent avec les portefeuilles matériels et la multisignature. L’application prépare la transaction, l’appareil la signe, puis l’application la diffuse.',
      'Vous pouvez transférer une PSBT par câble, code QR ou carte mémoire : un appareil de signature n’a jamais besoin de toucher Internet.',
    ],
    matches: ['PSBT', 'transaction bitcoin partiellement signée'],
  },
  'public-key': {
    term: 'Clé publique',
    short: 'La moitié partageable d’une paire de clés. Votre portefeuille s’en sert pour créer les adresses où l’on vous paie.',
    body: [
      'Une clé publique est dérivée d’une clé privée, mais on ne peut pas retrouver la clé privée à partir d’elle. Les adresses sont une forme abrégée des clés publiques.',
      'Partager une adresse est sans danger. Elle montre le bitcoin qui y a été envoyé, mais ne permet pas de dépenser.',
    ],
    matches: ['clé publique', 'clés publiques'],
  },
  'recovery-words': {
    term: 'Mots de récupération',
    short: 'Une liste de 12 ou 24 mots qui peut restaurer votre portefeuille et le bitcoin qu’il contient sur n’importe quel appareil compatible. On l’appelle aussi phrase secrète.',
    body: [
      'Votre portefeuille affiche les mots une seule fois, à la configuration. Notez-les dans l’ordre, sur papier ou sur métal, et rangez-les dans un endroit sûr et privé. Quiconque les voit peut prendre votre bitcoin.',
      'Ne les photographiez jamais, ne les stockez pas dans le nuage et ne les tapez jamais dans un site Web. Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre votre bitcoin.',
    ],
    matches: ['mots de récupération', 'phrase de récupération', 'phrases de récupération', 'phrase secrète', 'phrase mnémonique'],
  },
  sats: {
    term: 'Sats',
    short: 'La plus petite unité du bitcoin. Un bitcoin vaut 100 000 000 de sats.',
    body: [
      'Les sats, abréviation de satoshis, doivent leur nom à Satoshi Nakamoto, le créateur de Bitcoin. Afficher les prix en sats rend les petits montants plus lisibles : 50 000 sats plutôt que 0,0005 bitcoin.',
      'Pas besoin d’acheter un bitcoin entier. La plupart des gens achètent en dollars et reçoivent des sats.',
    ],
    matches: ['sats', 'satoshi', 'satoshis'],
  },
  'self-custody': {
    term: 'Autogarde',
    short: 'Détenir les clés de votre propre bitcoin dans un portefeuille que vous contrôlez, au lieu de le laisser à une entreprise.',
    body: [
      'En autogarde, personne ne peut geler ou perdre votre bitcoin à votre place. La responsabilité vous revient aussi : aucun service ne peut réinitialiser une clé perdue.',
      'Commencez avec un petit montant, exercez-vous à restaurer votre portefeuille à partir des mots de récupération, puis transférez davantage. Si vous perdez vos clés ou vos mots de récupération, vous pouvez perdre votre bitcoin.',
    ],
    matches: ['autogarde', 'auto-garde', 'autodétention', 'non dépositaire'],
  },
  spread: {
    term: 'Écart (spread)',
    short: 'La différence entre le prix payé pour acheter du bitcoin et le prix obtenu pour le vendre au même moment.',
    body: [
      'Certaines applications annoncent peu ou pas de frais, mais intègrent leur marge dans l’écart. Comparez le prix proposé au prix du marché pour voir le coût réel.',
      'Un écart large vous coûte à l’achat, puis encore à la vente.',
    ],
    matches: ['l’écart', 'écart acheteur-vendeur', 'spread'],
  },
  'stacking-sats': {
    term: 'Accumuler des sats (stacking)',
    short: 'Ajouter régulièrement à votre bitcoin au fil du temps, souvent par petits achats réguliers.',
    body: [
      'Accumuler veut souvent dire faire des achats périodiques, récupérer des sats sur ses achats ou recevoir une partie de sa paie en bitcoin. Les montants peuvent être petits.',
      'Accumuler est une habitude, pas une stratégie qui garantit un rendement.',
    ],
    matches: ['accumuler des sats', 'accumulation de sats', 'stacking'],
  },
  'supply-cap': {
    term: 'Plafond de l’offre',
    short: 'La limite fixe inscrite dans le code de Bitcoin : un peu moins de 21 millions de bitcoins existeront un jour.',
    body: [
      'Le nouveau bitcoin n’entre en circulation que par les récompenses de minage, et le calendrier des halvings réduit ces récompenses avec le temps jusqu’à ce qu’elles s’arrêtent.',
      'Changer le plafond exigerait l’accord de presque tous ceux qui font tourner le logiciel Bitcoin, c’est pourquoi on le considère comme fixe.',
    ],
    matches: ['plafond de l’offre', '21 millions', 'offre fixe'],
  },
  'transaction-id': {
    term: 'Identifiant de transaction (TXID)',
    short: 'Un code unique pour chaque transaction Bitcoin, que vous pouvez consulter dans un explorateur de blocs.',
    body: [
      'Les plateformes et les portefeuilles affichent un TXID après un envoi. Les équipes de soutien le demandent souvent quand un dépôt n’est pas arrivé.',
      'Quiconque a le TXID peut voir les montants et les adresses en cause : ne le partagez qu’avec ceux qui en ont besoin.',
    ],
    matches: ['identifiant de transaction', 'identifiants de transaction', 'TXID'],
  },
  utxo: {
    term: 'UTXO',
    short: 'Une sortie de transaction non dépensée : un morceau distinct de bitcoin que votre portefeuille détient, comme un billet dans un portefeuille.',
    body: [
      'Chaque fois que vous recevez du bitcoin, vous obtenez un nouvel UTXO. Quand vous dépensez, votre portefeuille combine des UTXO et vous renvoie la monnaie sous forme d’un nouvel UTXO.',
      'Beaucoup de petits UTXO coûtent plus de frais à dépenser plus tard. Le contrôle des pièces vous permet de choisir lesquels dépenser, ce qui aide aussi la confidentialité.',
    ],
    matches: ['UTXO', 'sortie non dépensée', 'sorties non dépensées', 'contrôle des pièces'],
  },
  'extended-public-key': {
    term: 'Clé publique étendue (xpub)',
    short: 'Une clé qui permet à un portefeuille de voir chaque adresse et chaque solde d’un compte, mais pas d’en dépenser.',
    body: [
      'Les portefeuilles en lecture seule et les configurations multisignatures utilisent une xpub (aussi affichée comme ypub ou zpub) pour suivre votre bitcoin sans détenir les clés privées.',
      'Elle ne peut pas dépenser, mais elle révèle tout votre historique et vos adresses futures. Traitez-la comme une information privée.',
    ],
    matches: ['xpub', 'zpub', 'clé publique étendue', 'clés publiques étendues'],
  },
  'white-paper': {
    term: 'Livre blanc de Bitcoin',
    short: 'Le document de neuf pages, publié par Satoshi Nakamoto en 2008, qui a décrit Bitcoin pour la première fois.',
    body: [
      'Son titre : « Bitcoin: A Peer-to-Peer Electronic Cash System » (un système de monnaie électronique pair à pair). Il explique comment la preuve de travail permet à des inconnus de s’entendre sur un seul registre de paiements sans banque au milieu.',
      'Il est court et lisible, et c’est une bonne première source primaire.',
    ],
    matches: ['livre blanc', 'livre blanc de Bitcoin', 'white paper', 'whitepaper'],
  },
  bitcoin: {
    term: 'Bitcoin',
    short: 'Une monnaie numérique à l’offre fixe d’un peu moins de 21 millions d’unités, gérée par un réseau public qu’aucune entreprise ni aucun gouvernement ne contrôle.',
    body: [
      'Bitcoin avec un B majuscule désigne en général le réseau et ses règles; bitcoin avec un b minuscule, ou BTC, désigne les unités. Tout le monde peut en envoyer, en recevoir ou en détenir avec un portefeuille, et tout le monde peut vérifier le registre de chaque paiement.',
      'Qui détient les clés privées contrôle les bitcoins : une clé perdue ou un paiement à un fraudeur ne peut généralement pas être annulé. Le prix peut chuter rapidement et vous pouvez perdre de l’argent.',
    ],
    matches: ['bitcoin', 'BTC'],
  },
  'bitcoin-wallet': {
    term: 'Portefeuille bitcoin',
    short: 'Une application ou un appareil qui détient les clés de votre bitcoin et vous permet de recevoir, d’envoyer et de consulter votre solde.',
    body: [
      'Le portefeuille ne contient pas les bitcoins : ils restent sur la chaîne de blocs. Il contient les clés qui prouvent qu’ils sont à vous. Un portefeuille chaud tourne sur votre téléphone ou votre ordinateur, un portefeuille matériel sur un appareil distinct.',
      'À la création, le portefeuille affiche des mots de récupération. Notez-les hors ligne et gardez-les privés : quiconque les voit peut prendre votre bitcoin.',
    ],
    matches: ['portefeuille bitcoin', 'portefeuilles bitcoin', 'application de portefeuille', 'applications de portefeuille'],
  },
  'satoshi-nakamoto': {
    term: 'Satoshi Nakamoto',
    short: 'La personne ou le groupe sous pseudonyme qui a écrit le livre blanc de Bitcoin en 2008 et lancé le réseau en 2009.',
    body: [
      'Satoshi a travaillé sur Bitcoin avec les premiers développeurs par courriel et sur des forums, puis s’est retiré en 2011. Personne n’a prouvé qui est Satoshi.',
      'La plus petite unité du bitcoin, le satoshi ou sat, porte son nom.',
    ],
    matches: ['Satoshi Nakamoto', 'Nakamoto'],
  },
  'genesis-block': {
    term: 'Bloc genèse',
    short: 'Le premier bloc de la chaîne de blocs de Bitcoin, miné par Satoshi Nakamoto le 3 janvier 2009.',
    body: [
      'Il contient un titre de journal du jour sur un deuxième sauvetage des banques en Grande-Bretagne, que beaucoup lisent comme un commentaire sur la raison d’être de Bitcoin.',
      'Chaque bloc suivant remonte jusqu’à lui. Sa récompense de 50 bitcoins ne pourra jamais être dépensée.',
    ],
    matches: ['bloc genèse', 'bloc génésis', 'bloc zéro', 'bloc 0'],
  },
  'block-reward': {
    term: 'Récompense de bloc',
    short: 'Le nouveau bitcoin, plus les frais, qu’un mineur touche pour avoir ajouté un bloc valide. La part de nouveau bitcoin diminue de moitié tous les 210 000 blocs.',
    body: [
      'Les nouvelles unités, appelées subvention, ont commencé à 50 bitcoins par bloc. Depuis le halving de 2024, c’est 3,125 bitcoins. C’est ainsi que chaque bitcoin entre en circulation.',
      'À mesure que la subvention diminue, les frais de transaction sont censés payer une part croissante du revenu des mineurs.',
    ],
    matches: ['récompense de bloc', 'récompenses de bloc', 'subvention de bloc'],
  },
  'spot-bitcoin-etf': {
    term: 'FNB de bitcoin au comptant',
    short: 'Un fonds qui détient du bitcoin et se négocie en bourse, pour suivre le prix du bitcoin depuis un compte de courtage.',
    body: [
      'Le Canada a inscrit certains des premiers FNB de bitcoin au comptant en 2021; les États-Unis ont suivi en 2024. Ils peuvent être placés dans des comptes enregistrés comme un CELI ou un REER.',
      'Vous ne détenez jamais les clés : vous ne pouvez ni retirer le bitcoin ni le dépenser. Vous payez des frais de gestion annuels, et le dépositaire du fonds garde les bitcoins.',
    ],
    matches: ['FNB de bitcoin au comptant', 'FNB de bitcoin', 'FNB bitcoin', 'FNB au comptant', 'FNB', 'ETF'],
  },
  hodl: {
    term: 'HODL',
    short: 'Jargon bitcoin pour conserver malgré les variations de prix au lieu de vendre. Né d’une faute de frappe sur « hold » dans un forum en 2013.',
    body: [
      'On le lit aujourd’hui comme « hold on for dear life » (tenir bon coûte que coûte). Il décrit une approche à long terme : continuer d’accumuler, détenir ses propres clés et ignorer les prix du jour.',
      'Conserver n’élimine pas le risque. Le prix peut rester bas pendant des années.',
    ],
    matches: ['HODL', 'hodler', 'hodlers'],
  },
  'fiat-money': {
    term: 'Monnaie fiduciaire',
    short: 'L’argent émis par un gouvernement, comme le dollar canadien, dont la valeur repose sur la loi et la confiance plutôt que sur une marchandise.',
    body: [
      'Les banques centrales peuvent créer davantage de monnaie fiduciaire, ce qui tend à réduire le pouvoir d’achat de chaque unité avec le temps. Les bitcoineurs disent souvent « fiat » pour parler simplement de l’argent ordinaire.',
      'Une rampe d’entrée convertit la monnaie fiduciaire en bitcoin; une rampe de sortie reconvertit le bitcoin en monnaie fiduciaire.',
    ],
    matches: ['monnaie fiduciaire', 'monnaies fiduciaires', 'fiat', 'rampe d’entrée', 'rampe de sortie'],
  },
  inflation: {
    term: 'Inflation',
    short: 'Une hausse générale des prix : chaque dollar achète moins avec le temps.',
    body: [
      'Au Canada, l’inflation se mesure avec l’Indice des prix à la consommation. Beaucoup de bitcoineurs utilisent aussi le mot pour la croissance de la masse monétaire, qu’ils voient comme la cause.',
      'La nouvelle offre de bitcoin baisse à chaque halving, ce qui explique que certains le gardent comme épargne. Son prix en dollars varie quand même beaucoup.',
    ],
    matches: ['inflation', 'inflation monétaire', 'dépréciation monétaire', 'planche à billets'],
  },
  'sound-money': {
    term: 'Monnaie saine',
    short: 'Une monnaie dont l’offre ne peut pas être augmentée à volonté, si bien qu’elle garde sa valeur sur de longues périodes.',
    body: [
      'L’or en était l’exemple classique. Les bitcoineurs soutiennent que le bitcoin est une monnaie saine parce que son plafond et son calendrier d’émission sont inscrits dans le code et vérifiés par chaque nœud.',
      'L’idée porte sur l’offre, pas sur le prix à court terme. Le prix du bitcoin en dollars reste volatil.',
    ],
    matches: ['monnaie saine', 'monnaie forte'],
  },
  segwit: {
    term: 'SegWit',
    short: 'Segregated Witness (témoin séparé) : une mise à niveau de 2017 qui a fait de la place pour plus de transactions par bloc et réduit les frais des adresses modernes.',
    body: [
      'Les adresses SegWit natives commencent par « bc1q ». Envoyer depuis elles coûte moins cher que depuis les anciennes adresses qui commencent par « 1 » ou « 3 ».',
      'SegWit a aussi corrigé un bogue qui bloquait le Lightning Network, ce qui a rendu Lightning possible.',
    ],
    matches: ['SegWit', 'témoin séparé', 'SegWit natif'],
  },
  taproot: {
    term: 'Taproot',
    short: 'Une mise à niveau de 2021 qui a rendu les conditions de dépense complexes, comme la multisignature, moins chères et plus privées.',
    body: [
      'Les adresses Taproot commencent par « bc1p ». Une multisignature ou un autre portefeuille complexe utilisant Taproot peut ressembler, sur la chaîne, à un paiement ordinaire à clé unique.',
      'Elle a été activée par un soft fork : les anciens portefeuilles ont continué de fonctionner.',
    ],
    matches: ['Taproot'],
  },
  'bitcoin-improvement-proposal': {
    term: 'Proposition d’amélioration de Bitcoin (BIP)',
    short: 'Un document de conception public qui propose un changement ou une norme pour Bitcoin.',
    body: [
      'Certains BIP changent le protocole; d’autres établissent des normes communes. Le BIP39, par exemple, définit la liste de mots de récupération qu’utilisent la plupart des portefeuilles.',
      'Un BIP ne fait partie de Bitcoin que si les opérateurs de nœuds choisissent de faire tourner un logiciel qui le suit.',
    ],
    matches: ['BIP', 'BIP39', 'proposition d’amélioration de Bitcoin', 'propositions d’amélioration de Bitcoin'],
  },
  'soft-fork': {
    term: 'Soft fork et hard fork',
    short: 'Des façons de changer les règles de Bitcoin. Un soft fork les resserre pour que les anciens nœuds suivent encore; un hard fork les assouplit et sépare les nœuds qui ne se mettent pas à niveau.',
    body: [
      'Les mises à niveau comme SegWit et Taproot étaient des soft forks. Un hard fork crée une chaîne séparée pour ceux qui adoptent les nouvelles règles.',
      'Si quelqu’un vous offre des « jetons gratuits » issus d’un fork, n’entrez pas vos mots de récupération dans une application inconnue pour les réclamer.',
    ],
    matches: ['soft fork', 'soft forks', 'hard fork', 'hard forks', 'scission de la chaîne'],
  },
  'replace-by-fee': {
    term: 'Remplacement par les frais (RBF)',
    short: 'Renvoyer une transaction non confirmée avec des frais plus élevés pour que les mineurs la prennent plus tôt.',
    body: [
      'Si un paiement est bloqué dans le mempool, un portefeuille compatible RBF vous permet d’augmenter les frais. La nouvelle version remplace l’ancienne.',
      'Comme un paiement non confirmé peut être remplacé, attendez les confirmations avant de considérer un gros paiement comme définitif.',
    ],
    matches: ['remplacement par les frais', 'RBF', 'augmenter les frais', 'replace-by-fee'],
  },
  'child-pays-for-parent': {
    term: 'L’enfant paie pour le parent (CPFP)',
    short: 'Accélérer une transaction bloquée en dépensant sa sortie dans une nouvelle transaction aux frais élevés, pour que les mineurs confirment les deux ensemble.',
    body: [
      'Le destinataire peut aussi s’en servir, puisqu’il contrôle la nouvelle sortie. Les mineurs regardent les frais combinés de la paire.',
      'Ça coûte plus cher que le remplacement par les frais, mais ça fonctionne quand vous ne pouvez pas modifier la transaction d’origine.',
    ],
    matches: ['l’enfant paie pour le parent', 'CPFP', 'child pays for parent'],
  },
  'double-spend': {
    term: 'Double dépense',
    short: 'Dépenser deux fois le même bitcoin. La preuve de travail et les confirmations rendent cela irréaliste une fois qu’un paiement est enfoui sous des blocs.',
    body: [
      'Avant Bitcoin, l’argent numérique avait besoin d’une entreprise de confiance pour empêcher la double dépense. Bitcoin règle le problème avec un registre public que les mineurs prolongent et que les nœuds vérifient.',
      'Un paiement non confirmé peut encore être remplacé, c’est pourquoi les commerçants attendent des confirmations pour les gros montants.',
    ],
    matches: ['double dépense', 'doubles dépenses'],
  },
  'fifty-one-percent-attack': {
    term: 'Attaque des 51 %',
    short: 'Une attaque où quelqu’un contrôle la majorité de la puissance de minage et s’en sert pour réécrire des blocs récents ou bloquer des transactions.',
    body: [
      'Avec la majorité du taux de hachage, un attaquant pourrait annuler ses propres paiements récents. Il ne pourrait ni prendre le bitcoin des autres ni changer le plafond de l’offre.',
      'Le taux de hachage de Bitcoin rend cela extrêmement coûteux. Attendre plus de confirmations protège davantage les gros paiements.',
    ],
    matches: ['attaque des 51 %', 'attaque des 51 pour cent', 'attaque majoritaire'],
  },
  'change-address': {
    term: 'Adresse de monnaie',
    short: 'Une adresse de votre propre portefeuille qui reçoit le reste quand vous dépensez une partie d’un UTXO.',
    body: [
      'Si vous détenez un UTXO de 0,1 bitcoin et payez 0,02, la transaction envoie 0,02 au destinataire et le reste, moins les frais, à une nouvelle adresse de monnaie que vous contrôlez.',
      'Les portefeuilles s’en occupent automatiquement. Si vous restaurez un portefeuille dans une application qui ne voit pas les adresses de monnaie, le solde peut sembler faux.',
    ],
    matches: ['adresse de monnaie', 'adresses de monnaie', 'sortie de monnaie'],
  },
  'address-reuse': {
    term: 'Réutilisation d’adresse',
    short: 'Recevoir plus d’un paiement à la même adresse bitcoin, ce qui relie publiquement vos paiements entre eux.',
    body: [
      'Quiconque connaît un paiement peut alors voir vos autres paiements et votre solde dans un explorateur de blocs. Les portefeuilles récents vous donnent une nouvelle adresse à chaque fois.',
      'Utilisez une nouvelle adresse pour chaque paiement reçu, surtout des plateformes ou de gens qui savent qui vous êtes.',
    ],
    matches: ['réutilisation d’adresse', 'réutilisation des adresses', 'adresse réutilisée', 'adresses réutilisées'],
  },
  'watch-only-wallet': {
    term: 'Portefeuille en lecture seule',
    short: 'Un portefeuille qui affiche votre solde et crée des adresses de réception, mais ne détient aucune clé privée et ne peut donc pas dépenser.',
    body: [
      'Vous le chargez avec votre clé publique étendue. C’est pratique sur un téléphone pour surveiller votre stockage à froid ou préparer des transactions qu’un portefeuille matériel signera.',
      'Il révèle quand même tout votre historique : gardez-le privé.',
    ],
    matches: ['portefeuille en lecture seule', 'portefeuilles en lecture seule', 'lecture seule', 'watch-only'],
  },
  'air-gapped': {
    term: 'Isolé (air-gapped)',
    short: 'Un appareil de signature qui ne se connecte jamais à un ordinateur ni à Internet, et qui transmet les transactions par code QR ou carte mémoire.',
    body: [
      'Garder l’appareil hors de tout réseau réduit les façons dont un logiciel malveillant pourrait atteindre vos clés. Les transactions non signées et signées circulent sous forme de PSBT.',
      'Ça ajoute des étapes à chaque dépense : c’est mieux adapté à l’épargne à long terme qu’à l’usage quotidien.',
    ],
    matches: ['air-gapped', 'isolé du réseau', 'isolation physique'],
  },
  'metal-backup': {
    term: 'Sauvegarde sur métal',
    short: 'Des mots de récupération estampés ou gravés dans l’acier ou le titane pour survivre au feu et à l’eau.',
    body: [
      'Le papier brûle, pâlit et se mouille. Une plaque de métal garde vos mots de récupération lisibles pendant des décennies.',
      'Rangez-la dans un endroit sûr et privé. Quiconque la trouve peut prendre votre bitcoin, sauf si vous utilisez aussi une phrase de passe.',
    ],
    matches: ['sauvegarde sur métal', 'sauvegardes sur métal', 'plaque de métal', 'plaque d’acier'],
  },
  'collaborative-custody': {
    term: 'Garde collaborative',
    short: 'Une multisignature où vous détenez la plupart des clés et une entreprise en détient une : elle peut vous aider à récupérer, mais pas dépenser seule.',
    body: [
      'Une configuration courante est 2 sur 3 : vous gardez deux clés et l’entreprise une. Vous pouvez dépenser sans l’entreprise, et si vous perdez une clé, elle peut cosigner avec votre autre clé.',
      'Vous payez des frais pour le service. Vérifiez comment vous récupéreriez votre bitcoin si l’entreprise fermait ses portes.',
    ],
    matches: ['garde collaborative', 'garde assistée'],
  },
  'inheritance-plan': {
    term: 'Plan de succession bitcoin',
    short: 'Des étapes écrites et des dispositions qui permettent à vos héritiers de trouver et de récupérer votre bitcoin si vous décédez ou ne pouvez plus agir.',
    body: [
      'Sans plan, du bitcoin en autogarde peut être perdu pour de bon. Vos héritiers doivent savoir ce que vous détenez, où sont les clés ou les mots de récupération et comment les utiliser, sans que personne ne puisse les prendre avant le temps.',
      'La multisignature, la garde collaborative et une lettre laissée avec votre testament font souvent partie d’un plan. Parlez-en à un avocat ou à un notaire spécialisé en successions.',
    ],
    matches: ['plan de succession', 'plans de succession', 'planification successorale', 'succession bitcoin'],
  },
  'proof-of-reserves': {
    term: 'Preuve de réserves',
    short: 'Une vérification qui montre qu’une plateforme détient assez de bitcoin pour couvrir les soldes de ses clients.',
    body: [
      'Les plateformes publient leurs adresses ou une preuve signée, parfois avec le rapport d’un auditeur, pour que les clients confirment que leur solde est inclus.',
      'C’est un instantané, qui peut ne pas montrer les dettes de l’entreprise. Retirer vers un portefeuille que vous contrôlez règle la question.',
    ],
    matches: ['preuve de réserves', 'preuves de réserves'],
  },
  'lightning-invoice': {
    term: 'Facture Lightning',
    short: 'Une demande de paiement, en général un code QR qui commence par « lnbc », qui indique à un portefeuille Lightning combien payer et à qui.',
    body: [
      'La plupart des factures sont pour un montant fixe, servent une seule fois et expirent rapidement. Une adresse Lightning ressemble à une adresse courriel et peut recevoir des paiements encore et encore.',
      'Une adresse bitcoin sur la chaîne et une facture Lightning sont deux choses différentes. Vérifiez laquelle votre expéditeur prend en charge.',
    ],
    matches: ['facture Lightning', 'factures Lightning', 'BOLT11', 'adresse Lightning', 'adresses Lightning'],
  },
  'payment-channel': {
    term: 'Canal de paiement',
    short: 'Un solde partagé entre deux nœuds Lightning, ouvert par une transaction sur la chaîne, qui leur permet de se payer instantanément hors chaîne.',
    body: [
      'Les canaux se relient en réseau : vous pouvez payer des gens avec qui vous n’avez pas de canal. Chaque canal a une capacité : vous ne pouvez envoyer que ce qui est de votre côté et recevoir que ce qui est de l’autre, la liquidité entrante.',
      'L’ouverture et la fermeture d’un canal sont des transactions sur la chaîne, avec des frais normaux. Beaucoup de portefeuilles gèrent les canaux pour vous.',
    ],
    matches: ['canal de paiement', 'canaux de paiement', 'canal Lightning', 'canaux Lightning', 'liquidité entrante'],
  },
  asic: {
    term: 'Mineur ASIC',
    short: 'Un ordinateur conçu uniquement pour le hachage de la preuve de travail de Bitcoin, bien plus rapide que n’importe quelle puce généraliste.',
    body: [
      'ASIC signifie circuit intégré propre à une application. Tout le minage sérieux de Bitcoin les utilise. Ils sont bruyants, chauds et consomment beaucoup d’électricité.',
      'Leur rentabilité dépend du coût de l’électricité, du prix du bitcoin et de la difficulté du réseau. Méfiez-vous des contrats de minage qui promettent des rendements fixes.',
    ],
    matches: ['ASIC', 'mineur ASIC', 'mineurs ASIC'],
  },
  'mining-pool': {
    term: 'Coopérative de minage (pool)',
    short: 'Un groupe de mineurs qui combinent leur taux de hachage et se partagent les récompenses, pour des paiements plus petits mais plus réguliers.',
    body: [
      'Un petit mineur seul pourrait attendre des années avant de trouver un bloc. Dans une coopérative, chaque membre est payé en proportion du travail fourni.',
      'Les coopératives choisissent quelles transactions entrent dans les blocs : la répartition du taux de hachage entre elles compte pour la résistance de Bitcoin à la censure.',
    ],
    matches: ['coopérative de minage', 'coopératives de minage', 'pool de minage', 'pools de minage'],
  },
  coinjoin: {
    term: 'CoinJoin',
    short: 'Une transaction où plusieurs personnes combinent leurs paiements pour qu’il soit plus difficile de savoir quelle entrée a payé quelle sortie.',
    body: [
      'Le CoinJoin améliore la confidentialité sur une chaîne de blocs publique. Chaque participant garde le contrôle de ses propres clés du début à la fin.',
      'Certaines plateformes peuvent poser des questions sur un dépôt issu d’un CoinJoin, ou le refuser. Connaissez les règles de votre plateforme et la loi chez vous.',
    ],
    matches: ['CoinJoin', 'coinjoins'],
  },
  dust: {
    term: 'Poussière',
    short: 'Un montant de bitcoin si petit que les frais pour le dépenser coûteraient plus qu’il ne vaut.',
    body: [
      'La poussière s’accumule avec les petits paiements et la monnaie. La dépenser avec d’autres pièces peut aussi relier vos adresses entre elles.',
      'De minuscules dépôts inattendus peuvent être une « attaque par poussière » destinée à vous suivre. Le contrôle des pièces vous permet de les laisser de côté.',
    ],
    matches: ['poussière', 'limite de poussière', 'attaque par poussière', 'attaques par poussière'],
  },
  'superficial-loss': {
    term: 'Perte apparente',
    short: 'Une règle fiscale canadienne qui refuse une perte en capital si vous rachetez du bitcoin dans les 30 jours avant ou après l’avoir vendu à perte.',
    body: [
      'Si vous, ou une personne affiliée, achetez du bitcoin dans cette fenêtre de 61 jours et le détenez encore à la fin, la perte ne peut pas être déduite à ce moment-là. Elle s’ajoute au prix de base rajusté du bitcoin racheté.',
      'Planifiez vos ventes à des fins fiscales en tenant compte de cette règle. Ceci est de l’information générale, pas un conseil fiscal.',
    ],
    matches: ['perte apparente', 'pertes apparentes', 'règle de la perte apparente'],
  },
  volatility: {
    term: 'Volatilité',
    short: 'L’ampleur et la vitesse des variations d’un prix. Le prix du bitcoin en dollars a souvent monté ou baissé fortement en peu de temps.',
    body: [
      'Le bitcoin a connu plusieurs baisses de plus de la moitié de sa valeur et de longues périodes sous son sommet précédent. Sa volatilité a eu tendance à diminuer à mesure que le marché a grandi, mais de grands mouvements surviennent encore.',
      'Acheter de petits montants au fil du temps et ne garder que ce que vous pouvez vous permettre de perdre aident à traverser ces mouvements.',
    ],
    matches: ['volatilité', 'volatile', 'volatiles'],
  },
  'market-cap': {
    term: 'Capitalisation boursière',
    short: 'Le prix d’un bitcoin multiplié par le nombre de bitcoins en circulation.',
    body: [
      'Elle donne une idée approximative de la valeur totale du réseau. Certains bitcoins comptés sont perdus pour de bon : le chiffre réel est donc plus bas.',
      'La capitalisation n’est pas de l’argent qui est entré. Elle suit le dernier prix négocié.',
    ],
    matches: ['capitalisation boursière', 'capitalisation'],
  },
  phishing: {
    term: 'Hameçonnage',
    short: 'De faux courriels, textos, publicités et sites qui se font passer pour une vraie entreprise afin de voler votre connexion, vos mots de récupération ou votre bitcoin.',
    body: [
      'Un piège courant : un message qui dit que votre portefeuille ou votre compte exige une action urgente, avec un lien vers une copie du vrai site. Les fausses applications de portefeuille et les faux comptes de soutien sur les réseaux sociaux sont courants aussi.',
      'Aucune vraie entreprise ne vous demandera jamais vos mots de récupération. Tapez les adresses vous-même ou utilisez des favoris, et ne téléchargez les applications que depuis le site du fabricant.',
    ],
    matches: ['hameçonnage', 'phishing', 'site d’hameçonnage', 'lien d’hameçonnage'],
  },
  'two-factor-authentication': {
    term: 'Authentification à deux facteurs (A2F)',
    short: 'Une deuxième vérification à la connexion, comme un code d’une application ou une clé de sécurité physique, en plus de votre mot de passe.',
    body: [
      'Activez-la pour chaque plateforme et chaque compte courriel. Une application d’authentification ou une clé de sécurité matérielle est bien plus sûre que des codes par texto, qui peuvent être volés par un échange de carte SIM.',
      'Rangez vos codes de secours A2F hors ligne. Perdre votre téléphone sans eux peut vous bloquer l’accès.',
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
  'peer-to-peer': {
    term: 'Pair à pair (P2P)',
    short: 'Directement entre personnes, sans entreprise au milieu. Bitcoin lui-même est un réseau pair à pair.',
    body: [
      'Les nœuds s’échangent directement les transactions et les blocs. Les plateformes d’échange P2P mettent en relation acheteurs et vendeurs de bitcoin, souvent avec un séquestre qui garde le bitcoin jusqu’à ce que le paiement soit confirmé.',
      'Les échanges P2P comportent un risque de fraude, comme des virements bancaires annulés. Utilisez des plateformes avec séquestre et notes de réputation, et ne vous rencontrez que dans des lieux publics.',
    ],
    matches: ['pair à pair', 'pair-à-pair', 'P2P'],
  },
  ordinals: {
    term: 'Ordinals et inscriptions',
    short: 'Une façon de numéroter des sats individuels et d’y attacher des données, comme des images ou du texte, sur la chaîne de blocs de Bitcoin.',
    body: [
      'Les inscriptions stockent leurs données dans des transactions : elles se disputent l’espace des blocs et ont fait monter les frais aux heures de pointe. Certains bitcoineurs les accueillent; d’autres y voient du pourriel.',
      'Si votre portefeuille détient des sats inscrits, les dépenser comme du bitcoin ordinaire peut faire partir l’inscription avec eux. La plupart des épargnants peuvent ignorer les ordinals.',
    ],
    matches: ['ordinals', 'inscription', 'inscriptions', 'sats inscrits'],
  },
};
