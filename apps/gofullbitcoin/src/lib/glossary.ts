import type { IGlossaryTerm } from '@gofull/blog/lib/glossary';

export const GLOSSARY_TITLE = 'Bitcoin glossary';

export const GLOSSARY_INTRO =
  'Plain-language definitions of the words you meet when you buy, hold, spend and report bitcoin. Each term has a short answer and a longer explanation, and guides link here the first time they use one.';

/**
 * GoFullBitcoin glossary. Bitcoin-only: no other coins or networks (verify:seo checks this file).
 * Definitions are general information. Keep numbers to the protocol's fixed
 * rules (sats per bitcoin, block timing, halving interval).
 */
export const GLOSSARY: IGlossaryTerm[] = [
  {
    slug: 'adjusted-cost-base',
    term: 'Adjusted cost base (ACB)',
    short: 'What your bitcoin cost you on average, including fees. Canadians use it to work out the gain or loss when they sell, trade or spend bitcoin.',
    body: [
      'Your adjusted cost base is the total you paid for all the bitcoin you hold, including trading fees, divided across the bitcoin you hold. Each new purchase changes it. When you dispose of some bitcoin, you compare what you got for it with the ACB of the amount you disposed of.',
      'Keep a record of every buy, sale and spend with the date, the amount of bitcoin, the dollar value and the fee. Without those records you cannot work out your ACB. This is general information, not tax advice.',
    ],
    matches: ['adjusted cost base', 'ACB'],
    related: ['capital-gain', 'disposition', 'dollar-cost-averaging'],
  },
  {
    slug: 'bitcoin-address',
    term: 'Bitcoin address',
    short: 'A string of letters and numbers, or a QR code, that tells someone where to send bitcoin to you.',
    body: [
      'Your wallet creates addresses from your keys. Most modern wallets give you a new address each time you receive, which keeps your payment history more private. Addresses that start with "bc1" are the most common type today.',
      'Bitcoin sent to the wrong address cannot be pulled back, so check the first and last few characters before you send, and test with a small amount the first time.',
    ],
    matches: ['bitcoin address', 'bitcoin addresses', 'receive address', 'receiving address', 'deposit address'],
    related: ['public-key', 'hot-wallet', 'transaction-id'],
  },
  {
    slug: 'bitcoin-atm',
    term: 'Bitcoin ATM',
    short: 'A kiosk that sells bitcoin for cash or a card and sends it to a wallet you scan.',
    body: [
      'Bitcoin ATMs are quick and need little set-up, but their prices usually include a much larger markup than an exchange. In Canada, operators must register with FINTRAC and check identity above set limits.',
      'Scammers often tell people to pay them through a Bitcoin ATM. No government agency, utility or bank will ask you to pay this way.',
    ],
    matches: ['bitcoin ATM', 'bitcoin ATMs'],
    related: ['fintrac', 'know-your-customer', 'exchange'],
  },
  {
    slug: 'bitcoin-standard',
    term: 'Bitcoin standard',
    short: 'Measuring savings and plans in bitcoin rather than in dollars.',
    body: [
      'On a bitcoin standard you think of bitcoin as your unit of savings: you save in it, get paid in it where you can and spend from it. It is a personal choice about how you hold your money, not a promise of any outcome.',
      "Bitcoin's price can fall fast and you can lose money. Going all in is a commitment you choose, with risks you should understand first.",
    ],
    matches: ['bitcoin standard'],
    related: ['stacking-sats', 'self-custody', 'supply-cap'],
  },
  {
    slug: 'block',
    term: 'Block',
    short: 'A batch of confirmed transactions added to the Bitcoin blockchain, about every 10 minutes on average.',
    body: [
      'Miners collect waiting transactions from the mempool into a block and compete to add it to the chain. Once a block is added, every transaction in it has its first confirmation.',
      'Each block points to the one before it, which is what makes the record hard to change: rewriting an old block would mean redoing the work for every block after it.',
    ],
    matches: ['block', 'blocks'],
    related: ['blockchain', 'confirmations', 'mining'],
  },
  {
    slug: 'block-explorer',
    term: 'Block explorer',
    short: 'A website that lets you look up any Bitcoin transaction, address or block.',
    body: [
      'Paste a transaction ID into a block explorer to see whether it is confirmed, how much fee it paid and where the bitcoin went. Explorers also show current fee rates.',
      'Looking up your own addresses on a public explorer tells that website which addresses you care about. Running your own node, or an explorer connected to it, avoids that.',
    ],
    matches: ['block explorer', 'block explorers'],
    related: ['transaction-id', 'fee-rate', 'node'],
  },
  {
    slug: 'blockchain',
    term: 'Blockchain',
    short: 'The shared record of every Bitcoin transaction, kept as a chain of blocks by thousands of computers.',
    body: [
      'Every full node keeps its own copy of the blockchain and checks each new block against the rules. No single company owns or edits it.',
      'Because the record is public, anyone can see the amounts and addresses in a transaction, though not the names behind them.',
    ],
    matches: ['blockchain'],
    related: ['block', 'node', 'on-chain'],
  },
  {
    slug: 'capital-gain',
    term: 'Capital gain',
    short: 'The profit when you dispose of bitcoin for more than its adjusted cost base. A capital loss is the reverse.',
    body: [
      'In Canada, the CRA generally treats bitcoin as a commodity. When you sell, trade or spend it, the difference between what you received and your adjusted cost base is usually a capital gain or loss, and part of a gain is taxable. If you trade as a business, the CRA may treat it as business income instead.',
      'Capital losses can offset capital gains. Rules change, so check current CRA guidance or speak to a tax professional. This is general information, not tax advice.',
    ],
    matches: ['capital gain', 'capital gains', 'capital loss', 'capital losses'],
    related: ['adjusted-cost-base', 'disposition'],
  },
  {
    slug: 'cold-storage',
    term: 'Cold storage',
    short: 'Keeping the keys to your bitcoin on a device that never connects to the internet.',
    body: [
      'A hardware wallet is the most common way to keep bitcoin in cold storage. The keys stay on the device, which signs transactions without exposing them to your phone or computer.',
      'Cold storage suits savings you do not plan to spend soon. Keep a small spending balance in a hot wallet instead.',
    ],
    matches: ['cold storage'],
    related: ['hardware-wallet', 'hot-wallet', 'self-custody'],
  },
  {
    slug: 'confirmations',
    term: 'Confirmations',
    short: 'How many blocks have been added since your transaction was included. More confirmations mean it is harder to reverse.',
    body: [
      'A transaction has one confirmation when it lands in a block, two when the next block is added on top, and so on. Many exchanges wait for a set number of confirmations before they credit a deposit.',
      'An unconfirmed transaction is still waiting in the mempool. If its fee rate is low, it can wait a long time when the network is busy.',
    ],
    matches: ['confirmations', 'confirmed transaction', 'unconfirmed transaction', 'unconfirmed transactions'],
    related: ['block', 'mempool', 'fee-rate'],
  },
  {
    slug: 'custodial',
    term: 'Custodial',
    short: 'A service holds the keys to your bitcoin for you, so you rely on it to let you withdraw.',
    body: [
      'Bitcoin on an exchange or in an app that holds the keys is custodial. It is convenient for buying, but the company controls the bitcoin. If it freezes withdrawals, is hacked or fails, you may not get it back.',
      'Moving bitcoin to a wallet where you hold the keys is called self-custody.',
    ],
    matches: ['custodial', 'custodian', 'custodians'],
    related: ['self-custody', 'exchange'],
  },
  {
    slug: 'difficulty-adjustment',
    term: 'Difficulty adjustment',
    short: 'An automatic change, every 2,016 blocks, that keeps blocks coming about every 10 minutes however much mining power joins or leaves.',
    body: [
      'If blocks have been found faster than every 10 minutes on average, the network makes the mining puzzle harder. If they have been slower, it makes it easier. The change happens about every two weeks.',
      'This is why adding more miners does not speed up Bitcoin or create bitcoin faster.',
    ],
    matches: ['difficulty adjustment', 'mining difficulty'],
    related: ['mining', 'hash-rate', 'block'],
  },
  {
    slug: 'disposition',
    term: 'Disposition',
    short: 'Selling, trading, spending or giving away bitcoin. In Canada, each one is a taxable event to record.',
    body: [
      'Paying for something with bitcoin is a disposition, just like selling it for dollars. Each one can create a capital gain or loss, worked out from your adjusted cost base.',
      'Moving bitcoin between your own wallets is not a disposition, but keep a record of the move. This is general information, not tax advice.',
    ],
    matches: ['disposition', 'dispositions', 'dispose of', 'disposing of'],
    related: ['capital-gain', 'adjusted-cost-base'],
  },
  {
    slug: 'dollar-cost-averaging',
    term: 'Dollar-cost averaging (DCA)',
    short: 'Buying a fixed dollar amount of bitcoin on a schedule, whatever the price.',
    body: [
      'Instead of trying to pick a good day to buy, you buy the same amount every week or month. Many exchanges can do this for you with a recurring buy.',
      'It spreads your purchases across many prices. It does not guarantee a profit or protect you from losses.',
    ],
    matches: ['dollar-cost averaging', 'dollar cost averaging', 'DCA', 'recurring buy', 'recurring buys'],
    related: ['stacking-sats', 'adjusted-cost-base'],
  },
  {
    slug: 'exchange',
    term: 'Exchange',
    short: 'A company where you buy and sell bitcoin for dollars.',
    body: [
      'To use an exchange in Canada you open an account, verify your identity and add money by bank transfer or another method. Look for one registered with FINTRAC and with the Canadian securities regulators where that applies.',
      'Exchanges are custodial while your bitcoin sits there. Many people withdraw to their own wallet after they buy.',
    ],
    matches: ['exchange', 'exchanges', 'bitcoin exchange'],
    related: ['custodial', 'know-your-customer', 'spread', 'market-order'],
  },
  {
    slug: 'fee-rate',
    term: 'Fee rate',
    short: 'What you pay miners to include a transaction, measured in sats per virtual byte (sat/vB).',
    body: [
      'Fees depend on the size of your transaction in bytes, not on how much bitcoin you send. When many people are sending at once, miners pick the highest fee rates first.',
      'Most wallets suggest a fee rate for fast, medium and slow confirmation. If a transaction is stuck, some wallets let you raise the fee.',
    ],
    matches: ['fee rate', 'fee rates', 'sats per vbyte', 'sat/vB', 'network fee', 'network fees', 'mining fee', 'mining fees', 'transaction fee', 'transaction fees'],
    related: ['mempool', 'confirmations', 'utxo'],
  },
  {
    slug: 'fintrac',
    term: 'FINTRAC',
    short: "Canada's financial intelligence agency. Businesses that deal in bitcoin must register with it as money services businesses.",
    body: [
      'FINTRAC, the Financial Transactions and Reports Analysis Centre of Canada, enforces the rules on money laundering. Exchanges and Bitcoin ATM operators that serve Canadians must register with it, verify customers and report some transactions.',
      "You can look up whether a company is registered in FINTRAC's public registry of money services businesses before you sign up.",
    ],
    matches: ['FINTRAC'],
    related: ['know-your-customer', 'exchange', 'bitcoin-atm'],
  },
  {
    slug: 'halving',
    term: 'Halving',
    short: 'Every 210,000 blocks, about every four years, the new bitcoin paid to miners per block is cut in half.',
    body: [
      'Miners earn newly created bitcoin for each block, plus the fees in it. The halving cuts the new-bitcoin part on a fixed schedule set in the code, which slows the creation of new bitcoin until the supply cap is reached.',
      'The schedule is known in advance. It does not set or predict the price.',
    ],
    matches: ['halving', 'halvings'],
    related: ['supply-cap', 'mining', 'block'],
  },
  {
    slug: 'hardware-wallet',
    term: 'Hardware wallet',
    short: 'A small device that keeps your bitcoin keys offline and signs transactions on the device itself.',
    body: [
      'You connect a hardware wallet to an app on your phone or computer to see your balance and build transactions, then confirm each one on the device screen. The keys never leave the device.',
      'Buy one directly from the maker, set it up yourself and write down the recovery words it shows you. If you lose your keys or recovery words, you can lose your bitcoin.',
    ],
    matches: ['hardware wallet', 'hardware wallets', 'signing device', 'signing devices'],
    related: ['cold-storage', 'recovery-words', 'self-custody', 'psbt'],
  },
  {
    slug: 'hash-rate',
    term: 'Hash rate',
    short: 'The total computing power miners point at Bitcoin. Higher hash rate makes the network harder to attack.',
    body: [
      'Miners make trillions of guesses a second to find a valid block. Hash rate measures how many guesses the whole network makes.',
      'The difficulty adjustment keeps block timing steady as hash rate rises or falls.',
    ],
    matches: ['hash rate', 'hashrate'],
    related: ['mining', 'difficulty-adjustment', 'proof-of-work'],
  },
  {
    slug: 'hot-wallet',
    term: 'Hot wallet',
    short: 'A wallet app on a phone or computer that is connected to the internet, good for small everyday amounts.',
    body: [
      'Hot wallets are free and easy to start with, and you hold the keys yourself. Because the device is online, they are more exposed to malware and theft than a hardware wallet.',
      'A common set-up is a hot wallet for spending money and cold storage for savings.',
    ],
    matches: ['hot wallet', 'hot wallets', 'mobile wallet', 'mobile wallets', 'software wallet', 'software wallets'],
    related: ['cold-storage', 'hardware-wallet', 'lightning-network'],
  },
  {
    slug: 'know-your-customer',
    term: 'Know your customer (KYC)',
    short: 'The identity checks an exchange must do before you can buy, such as photo ID and proof of address.',
    body: [
      'Canadian exchanges must verify who you are under FINTRAC rules. That usually means a photo of your ID, a selfie and sometimes proof of address or of where your money comes from.',
      'Your identity is then linked to the bitcoin you buy and to the addresses you withdraw to.',
    ],
    matches: ['KYC', 'know your customer', 'identity verification'],
    related: ['fintrac', 'exchange'],
  },
  {
    slug: 'lightning-network',
    term: 'Lightning Network',
    short: 'A payment network built on top of Bitcoin for fast, low-fee payments, especially small ones.',
    body: [
      'Lightning payments move through payment channels between users, so most of them never wait for a block. Only opening and closing a channel goes on-chain.',
      'Many wallets now handle Lightning for you. It suits spending and small amounts; long-term savings usually stay on-chain in cold storage.',
    ],
    matches: ['lightning network', 'lightning', 'lightning wallet', 'lightning wallets', 'lightning payment', 'lightning payments'],
    related: ['on-chain', 'hot-wallet', 'sats'],
  },
  {
    slug: 'limit-order',
    term: 'Limit order',
    short: 'An order to buy or sell bitcoin only at the price you set or better.',
    body: [
      'A limit order waits until the market reaches your price. It may fill partly, fully or not at all.',
      'On many exchanges, limit orders pay lower fees than market orders.',
    ],
    matches: ['limit order', 'limit orders'],
    related: ['market-order', 'spread', 'exchange'],
  },
  {
    slug: 'market-order',
    term: 'Market order',
    short: 'An order to buy or sell bitcoin right away at the best price available.',
    body: [
      'A market order fills immediately, but you take whatever price the order book offers at that moment. On a fast-moving day that can be worse than the price you saw.',
      'Simple "buy" buttons in many apps place market orders and often include a spread on top of the fee.',
    ],
    matches: ['market order', 'market orders'],
    related: ['limit-order', 'spread', 'exchange'],
  },
  {
    slug: 'mempool',
    term: 'Mempool',
    short: 'The waiting area for Bitcoin transactions that are sent but not yet in a block.',
    body: [
      'Each node keeps its own mempool. When it is crowded, miners choose the transactions with the highest fee rates first and the rest wait.',
      'Mempool websites show how busy the network is and what fee rate you need to confirm soon.',
    ],
    matches: ['mempool'],
    related: ['fee-rate', 'confirmations', 'block'],
  },
  {
    slug: 'mining',
    term: 'Mining',
    short: 'Using computers to add new blocks to Bitcoin, in return for newly created bitcoin and transaction fees.',
    body: [
      'Miners race to solve a puzzle that takes huge amounts of computing work. The first to solve it adds the next block and collects the reward. This is proof of work.',
      'Mining is what secures the record of transactions. You do not need to mine to buy, hold or use bitcoin.',
    ],
    matches: ['mining', 'miner', 'miners'],
    related: ['proof-of-work', 'hash-rate', 'halving', 'block'],
  },
  {
    slug: 'multisig',
    term: 'Multisig',
    short: 'A wallet that needs more than one key to spend, such as any two of three keys.',
    body: [
      'With a 2-of-3 multisig, you might keep three hardware wallets in different places. Losing one key, or having one stolen, does not lose or expose the bitcoin.',
      'Multisig takes more set-up and more careful record keeping, including a backup of the wallet details, not only the recovery words.',
    ],
    matches: ['multisig', 'multi-signature', 'multisignature'],
    related: ['hardware-wallet', 'self-custody', 'extended-public-key'],
  },
  {
    slug: 'node',
    term: 'Node',
    short: 'A computer running Bitcoin software that keeps a copy of the blockchain and checks every transaction against the rules.',
    body: [
      'A full node verifies everything for itself, so it does not have to trust anyone about your balance or the rules. Connecting your wallet to your own node also keeps your addresses private from third-party servers.',
      'Running a node is optional. Many people start without one and add it later.',
    ],
    matches: ['node', 'nodes', 'full node', 'full nodes'],
    related: ['blockchain', 'self-custody', 'mempool'],
  },
  {
    slug: 'on-chain',
    term: 'On-chain',
    short: 'A transaction recorded directly on the Bitcoin blockchain, as opposed to one on the Lightning Network or inside an exchange.',
    body: [
      'On-chain transactions are final once they have enough confirmations, and they pay a fee based on the fee rate.',
      'Moves inside an exchange account are only entries in its database until you withdraw on-chain.',
    ],
    matches: ['on-chain', 'onchain'],
    related: ['blockchain', 'lightning-network', 'fee-rate'],
  },
  {
    slug: 'passphrase',
    term: 'Passphrase',
    short: 'An optional extra word or phrase added to your recovery words that opens a separate wallet.',
    body: [
      'With a passphrase, someone who finds your recovery words still cannot reach your bitcoin without it. Each different passphrase opens a different wallet.',
      'If you forget the passphrase, the recovery words alone will not restore that wallet. Back it up separately from the words.',
    ],
    matches: ['passphrase', '25th word'],
    related: ['recovery-words', 'hardware-wallet'],
  },
  {
    slug: 'private-key',
    term: 'Private key',
    short: 'The secret that lets you spend bitcoin. Whoever has it controls the bitcoin.',
    body: [
      'Your wallet creates private keys from your recovery words and uses them to sign transactions. You rarely see a key itself; you back up the recovery words instead.',
      'Never type your recovery words or keys into a website or share them with anyone. If you lose your keys or recovery words, you can lose your bitcoin.',
    ],
    matches: ['private key', 'private keys'],
    related: ['public-key', 'recovery-words', 'self-custody'],
  },
  {
    slug: 'proof-of-work',
    term: 'Proof of work',
    short: "Bitcoin's way of agreeing on the next block: miners spend real computing energy, and the chain with the most work wins.",
    body: [
      'Because each block costs energy to produce, changing past blocks would mean redoing all that work faster than the rest of the network. That makes the record expensive to attack.',
      'Proof of work also decides who adds each block without anyone choosing.',
    ],
    matches: ['proof of work', 'proof-of-work'],
    related: ['mining', 'hash-rate', 'block'],
  },
  {
    slug: 'psbt',
    term: 'PSBT',
    short: 'A partially signed Bitcoin transaction: a standard file that lets one app build a transaction and another device sign it.',
    body: [
      'PSBTs are how many wallet apps work with hardware wallets and multisig. The app prepares the transaction, the device signs it, and the app sends it out.',
      'You can move a PSBT by cable, QR code or memory card, so a signing device never needs to touch the internet.',
    ],
    matches: ['PSBT', 'PSBTs', 'partially signed bitcoin transaction'],
    related: ['hardware-wallet', 'multisig'],
  },
  {
    slug: 'public-key',
    term: 'Public key',
    short: 'The shareable half of a key pair. Your wallet uses it to create the addresses people pay you at.',
    body: [
      'A public key is made from a private key, but the private key cannot be worked out from it. Addresses are a shortened form of public keys.',
      'Sharing an address is safe. It shows the bitcoin sent to it, but it cannot be used to spend.',
    ],
    matches: ['public key', 'public keys'],
    related: ['private-key', 'bitcoin-address', 'extended-public-key'],
  },
  {
    slug: 'recovery-words',
    term: 'Recovery words',
    short: 'A list of 12 or 24 words that can restore your wallet and the bitcoin in it on any compatible device. Also called a seed phrase.',
    body: [
      'Your wallet shows the words once when you set it up. Write them down in order, on paper or metal, and store them somewhere safe and private. Anyone who sees them can take your bitcoin.',
      'Never photograph them, store them in the cloud or type them into a website. If you lose your keys or recovery words, you can lose your bitcoin.',
    ],
    matches: ['recovery words', 'seed phrase', 'seed phrases', 'recovery phrase', 'recovery phrases', 'seed words', 'mnemonic'],
    related: ['private-key', 'passphrase', 'hardware-wallet', 'self-custody'],
  },
  {
    slug: 'sats',
    term: 'Sats',
    short: 'The smallest unit of bitcoin. One bitcoin is 100,000,000 sats.',
    body: [
      'Sats, short for satoshis, are named after Satoshi Nakamoto, the creator of Bitcoin. Pricing things in sats makes small amounts easier to read: 50,000 sats instead of 0.0005 bitcoin.',
      'You do not need to buy a whole bitcoin. Most people buy in dollars and receive sats.',
    ],
    matches: ['sats', 'satoshi', 'satoshis'],
    related: ['stacking-sats', 'lightning-network'],
  },
  {
    slug: 'self-custody',
    term: 'Self-custody',
    short: 'Holding the keys to your own bitcoin in a wallet you control, instead of leaving it with a company.',
    body: [
      'With self-custody, no one can freeze or lose your bitcoin for you. You also carry the responsibility: there is no support line to reset a lost key.',
      'Start with a small amount, practise restoring your wallet from the recovery words, then move more. If you lose your keys or recovery words, you can lose your bitcoin.',
    ],
    matches: ['self-custody', 'self custody', 'self-custodial'],
    related: ['custodial', 'hardware-wallet', 'recovery-words', 'cold-storage'],
  },
  {
    slug: 'spread',
    term: 'Spread',
    short: 'The gap between the price you pay to buy bitcoin and the price you would get to sell it at the same moment.',
    body: [
      'Some apps advertise low or no fees but build their charge into the spread instead. Compare the price you are offered with the market price to see the real cost.',
      'A wide spread costs you on the way in and again on the way out.',
    ],
    matches: ['the spread', 'a spread', 'spreads', 'bid-ask spread', 'price spread'],
    related: ['market-order', 'exchange'],
  },
  {
    slug: 'stacking-sats',
    term: 'Stacking sats',
    short: 'Steadily adding to your bitcoin over time, often with small regular buys.',
    body: [
      'Stacking usually means dollar-cost averaging, earning sats back on purchases or taking part of your pay in bitcoin. The amounts can be small.',
      'Stacking is a habit, not a strategy that guarantees a return.',
    ],
    matches: ['stacking sats', 'stack sats', 'stacking', 'stackers'],
    related: ['sats', 'dollar-cost-averaging', 'bitcoin-standard'],
  },
  {
    slug: 'supply-cap',
    term: 'Supply cap',
    short: 'The fixed limit in the Bitcoin code: just under 21 million bitcoin will ever exist.',
    body: [
      'New bitcoin enters circulation only as mining rewards, and the halving schedule shrinks those rewards over time until they stop.',
      'Changing the cap would require nearly everyone running Bitcoin software to agree, which is why people treat it as fixed.',
    ],
    matches: ['supply cap', '21 million', 'fixed supply'],
    related: ['halving', 'mining', 'bitcoin-standard'],
  },
  {
    slug: 'transaction-id',
    term: 'Transaction ID (TXID)',
    short: 'A unique code for each Bitcoin transaction that you can look up on a block explorer.',
    body: [
      'Exchanges and wallets show a TXID after you send. Support teams often ask for it when a deposit has not arrived.',
      'Anyone with the TXID can see the amounts and addresses involved, so share it only with people who need it.',
    ],
    matches: ['transaction ID', 'transaction IDs', 'TXID', 'TXIDs'],
    related: ['block-explorer', 'confirmations'],
  },
  {
    slug: 'utxo',
    term: 'UTXO',
    short: 'An unspent transaction output: one separate piece of bitcoin your wallet holds, like a note in a wallet.',
    body: [
      'Each time you receive bitcoin you get a new UTXO. When you spend, your wallet combines UTXOs and sends any change back to you as a new one.',
      'Many small UTXOs cost more in fees to spend later. Coin control lets you choose which ones to spend, which also helps privacy.',
    ],
    matches: ['UTXO', 'UTXOs', 'unspent transaction output', 'unspent transaction outputs', 'coin control'],
    related: ['fee-rate', 'bitcoin-address'],
  },
  {
    slug: 'extended-public-key',
    term: 'Extended public key (xpub)',
    short: 'A key that lets a wallet see every address and balance in an account, but not spend from it.',
    body: [
      'Watch-only wallets and multisig set-ups use an xpub (also shown as ypub or zpub) to track your bitcoin without holding the private keys.',
      'It cannot spend, but it reveals your whole history and future addresses. Treat it as private.',
    ],
    matches: ['xpub', 'xpubs', 'zpub', 'extended public key', 'extended public keys'],
    related: ['public-key', 'multisig'],
  },
  {
    slug: 'white-paper',
    term: 'Bitcoin white paper',
    short: 'The nine-page paper, published by Satoshi Nakamoto in 2008, that first described Bitcoin.',
    body: [
      'Its title is "Bitcoin: A Peer-to-Peer Electronic Cash System". It explains how proof of work lets strangers agree on one record of payments without a bank in the middle.',
      'It is short and readable, and a good first primary source.',
    ],
    matches: ['white paper', 'whitepaper'],
    related: ['proof-of-work', 'blockchain'],
  },
];
