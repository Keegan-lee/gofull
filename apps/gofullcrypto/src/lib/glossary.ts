import type { IGlossaryTerm } from '@gofull/blog/lib/glossary';

export const GLOSSARY_TITLE = 'Crypto glossary';

export const GLOSSARY_INTRO =
  'Plain-language definitions of the words you meet when you buy, hold, use and report crypto. Each term has a short answer and a longer explanation, and guides link here the first time they use one.';

/**
 * GoFullCrypto glossary. Definitions are general information. Keep numbers to
 * fixed protocol facts, and never name a price, a return or a prediction.
 */
export const GLOSSARY: IGlossaryTerm[] = [
  {
    slug: 'adjusted-cost-base',
    term: 'Adjusted cost base (ACB)',
    short: 'What you paid on average for each crypto asset, including fees. Canadians use it to work out the gain or loss when they sell, swap or spend.',
    body: [
      'You keep a separate ACB for each asset: one for your bitcoin, one for your ether and so on. Each purchase changes it. When you dispose of some, you compare what you got with the ACB of the amount you disposed of.',
      'Record every buy, sale, swap and spend with the date, the amount, the dollar value and the fee. A swap from one coin to another counts as disposing of the first. This is general information, not tax advice.',
    ],
    matches: ['adjusted cost base', 'ACB'],
    related: ['capital-gain', 'disposition', 'dollar-cost-averaging'],
  },
  {
    slug: 'airdrop',
    term: 'Airdrop',
    short: 'Free tokens sent to wallets, usually to promote a new project or reward early users.',
    body: [
      'Some airdrops are real and some are bait. A token that appears in your wallet unasked, with a link to "claim" more, is often a scam that asks you to sign a harmful approval.',
      'Airdropped tokens can count as income for tax. Check current CRA guidance.',
    ],
    matches: ['airdrop', 'airdrops', 'airdropped'],
    related: ['token', 'token-approval', 'phishing'],
  },
  {
    slug: 'altcoin',
    term: 'Altcoin',
    short: 'Any cryptocurrency other than bitcoin.',
    body: [
      'Ether, SOL and thousands of smaller coins are altcoins. They range from large networks with many users to projects with almost no use or liquidity.',
      'Smaller altcoins can lose most of their value quickly. Crypto prices can fall fast and you can lose money.',
    ],
    matches: ['altcoin', 'altcoins'],
    related: ['token', 'market-cap', 'bitcoin'],
  },
  {
    slug: 'bitcoin',
    term: 'Bitcoin',
    short: 'The first cryptocurrency, launched in 2009, with a supply fixed at just under 21 million coins.',
    body: [
      'Bitcoin runs on its own network secured by proof of work. Most people use it as savings or for payments rather than to run applications.',
      'If you only want bitcoin, our sister site GoFullBitcoin covers it in depth.',
    ],
    matches: ['bitcoin', 'BTC'],
    related: ['proof-of-work', 'altcoin', 'layer-2'],
  },
  {
    slug: 'blockchain',
    term: 'Blockchain',
    short: 'A shared record of transactions, kept in linked blocks by many computers so no single company controls it.',
    body: [
      'Each crypto network has its own blockchain and its own rules. Bitcoin, Ethereum and Solana are separate chains, and coins cannot move between them without a bridge or an exchange.',
      'Most blockchains are public: anyone can see the amounts and addresses in a transaction, though not the names behind them.',
    ],
    matches: ['blockchain', 'blockchains'],
    related: ['network', 'bridge', 'validator'],
  },
  {
    slug: 'bridge',
    term: 'Bridge',
    short: 'A service that moves tokens from one blockchain to another, usually by locking them on one side and issuing a copy on the other.',
    body: [
      'Bridges let you use assets on a different network, for example moving USDC from Ethereum to a layer 2. The copy is only as good as the bridge that backs it.',
      'Bridges have been a frequent target for hacks. Use well-known ones, start with a small amount and check you are on the right website.',
    ],
    matches: ['bridge', 'bridges', 'bridging'],
    related: ['wrapped-token', 'layer-2', 'smart-contract'],
  },
  {
    slug: 'capital-gain',
    term: 'Capital gain',
    short: 'The profit when you dispose of crypto for more than its adjusted cost base. A capital loss is the reverse.',
    body: [
      'In Canada, the CRA generally treats crypto as a commodity. Selling, swapping or spending it usually creates a capital gain or loss, and part of a gain is taxable. If you trade as a business, the CRA may treat it as business income instead.',
      'Capital losses can offset capital gains. Rules change, so check current CRA guidance or speak to a tax professional. This is general information, not tax advice.',
    ],
    matches: ['capital gain', 'capital gains', 'capital loss', 'capital losses'],
    related: ['adjusted-cost-base', 'disposition', 'tax-software'],
  },
  {
    slug: 'exchange',
    term: 'Exchange',
    short: 'A company where you buy, sell and swap crypto for dollars, and where the company holds the crypto for you until you withdraw.',
    body: [
      'To use an exchange in Canada you open an account, verify your identity and add money. Look for one registered with FINTRAC and with the Canadian securities regulators where that applies.',
      'While your crypto sits on an exchange it is custodial. Many people withdraw long-term holdings to their own wallet.',
    ],
    matches: ['exchange', 'exchanges', 'centralized exchange', 'centralized exchanges', 'trading platform', 'trading platforms'],
    related: ['custodial', 'know-your-customer', 'spread', 'decentralized-exchange'],
  },
  {
    slug: 'cold-storage',
    term: 'Cold storage',
    short: 'Keeping the keys to your crypto on a device that never connects to the internet.',
    body: [
      'A hardware wallet is the most common form of cold storage. It signs transactions on the device so the keys are never exposed to your phone or computer.',
      'Cold storage suits holdings you do not plan to move often. Keep a small balance in a hot wallet for everyday use.',
    ],
    matches: ['cold storage'],
    related: ['hardware-wallet', 'hot-wallet', 'self-custody'],
  },
  {
    slug: 'custodial',
    term: 'Custodial',
    short: 'A company holds the keys to your crypto, so you rely on it to let you withdraw.',
    body: [
      'Crypto on an exchange, or in an app that holds the keys, is custodial. It is convenient, but if the company freezes withdrawals, is hacked or fails, you may not get it back.',
      'Holding the keys yourself is called self-custody.',
    ],
    matches: ['custodial', 'custodian', 'custodians'],
    related: ['self-custody', 'exchange'],
  },
  {
    slug: 'decentralized-exchange',
    term: 'Decentralized exchange (DEX)',
    short: 'An app that swaps tokens directly from your own wallet using smart contracts, with no company holding your funds.',
    body: [
      'You connect a self-custody wallet, choose the tokens and sign the swap. Prices come from liquidity pools, so large trades in small pools can suffer slippage.',
      'There is no support line or identity check, and anyone can list a token, including fakes. Check the token contract address before you swap.',
    ],
    matches: ['decentralized exchange', 'decentralized exchanges', 'DEX', 'DEXs', 'DEXes'],
    related: ['liquidity', 'slippage', 'smart-contract', 'defi'],
  },
  {
    slug: 'defi',
    term: 'DeFi',
    short: 'Decentralized finance: lending, borrowing, swapping and earning run by smart contracts instead of companies.',
    body: [
      'DeFi apps run on blockchains such as Ethereum and Solana. You use them from your own wallet, and the rules are in public code.',
      'Code can have bugs, prices can move against you and there is no deposit insurance. Start small and understand each step before you sign.',
    ],
    matches: ['DeFi', 'decentralized finance'],
    related: ['smart-contract', 'decentralized-exchange', 'staking', 'token-approval'],
  },
  {
    slug: 'disposition',
    term: 'Disposition',
    short: 'Selling, swapping, spending or giving away crypto. In Canada, each one is a taxable event to record.',
    body: [
      'Swapping ether for SOL is a disposition of the ether, even though no dollars change hands. So is paying for something with crypto.',
      'Moving crypto between your own wallets is not a disposition, but keep a record of the move. This is general information, not tax advice.',
    ],
    matches: ['disposition', 'dispositions', 'dispose of', 'disposing of'],
    related: ['capital-gain', 'adjusted-cost-base'],
  },
  {
    slug: 'dollar-cost-averaging',
    term: 'Dollar-cost averaging (DCA)',
    short: 'Buying a fixed dollar amount on a schedule, whatever the price.',
    body: [
      'Instead of trying to pick a good day to buy, you buy the same amount every week or month. Many exchanges can do this for you with a recurring buy.',
      'It spreads your purchases across many prices. It does not guarantee a profit or protect you from losses.',
    ],
    matches: ['dollar-cost averaging', 'dollar cost averaging', 'DCA', 'recurring buy', 'recurring buys'],
    related: ['adjusted-cost-base', 'volatility'],
  },
  {
    slug: 'ethereum',
    term: 'Ethereum',
    short: 'A blockchain that runs smart contracts. Its currency is ether (ETH), which pays the network\'s gas fees.',
    body: [
      'Ethereum hosts many tokens, stablecoins and DeFi apps. It uses proof of stake, where validators lock up ether to secure the network.',
      'Fees on Ethereum itself can be high when it is busy, which is why many people use layer 2 networks built on top of it.',
    ],
    matches: ['ethereum', 'ether', 'ETH'],
    related: ['gas-fee', 'smart-contract', 'layer-2', 'proof-of-stake'],
  },
  {
    slug: 'fintrac',
    term: 'FINTRAC',
    short: "Canada's financial intelligence agency. Crypto businesses that serve Canadians must register with it as money services businesses.",
    body: [
      'FINTRAC, the Financial Transactions and Reports Analysis Centre of Canada, enforces the rules on money laundering. Exchanges must register with it, verify customers and report some transactions.',
      "You can look up whether a company is registered in FINTRAC's public registry of money services businesses before you sign up.",
    ],
    matches: ['FINTRAC'],
    related: ['know-your-customer', 'exchange'],
  },
  {
    slug: 'gas-fee',
    term: 'Gas fee',
    short: 'The network fee you pay to make a transaction or use an app on Ethereum and similar blockchains.',
    body: [
      'Gas pays validators to process your transaction. It is paid in the network\'s own coin, so you need a little ether on Ethereum, or SOL on Solana, even to move a stablecoin.',
      'Fees rise when the network is busy. Layer 2 networks usually cost much less.',
    ],
    matches: ['gas fee', 'gas fees', 'gas', 'network fee', 'network fees', 'transaction fee', 'transaction fees'],
    related: ['ethereum', 'layer-2', 'validator'],
  },
  {
    slug: 'hardware-wallet',
    term: 'Hardware wallet',
    short: 'A small device that keeps your crypto keys offline and signs transactions on the device itself.',
    body: [
      'You connect it to an app to see balances and build transactions, then confirm each one on the device screen. Check that the device supports every network you plan to use.',
      'Buy one directly from the maker, set it up yourself and write down the recovery phrase. If you lose your keys or recovery words, you can lose your crypto.',
    ],
    matches: ['hardware wallet', 'hardware wallets', 'signing device', 'signing devices'],
    related: ['cold-storage', 'recovery-phrase', 'self-custody'],
  },
  {
    slug: 'hot-wallet',
    term: 'Hot wallet',
    short: 'A wallet app or browser extension connected to the internet, good for small amounts and for using apps.',
    body: [
      'Hot wallets are free and let you hold your own keys and connect to DeFi apps. Because they are online, they are more exposed to malware, phishing and harmful approvals.',
      'A common set-up is a hot wallet for daily use and a hardware wallet for the rest.',
    ],
    matches: ['hot wallet', 'hot wallets', 'browser wallet', 'browser wallets', 'mobile wallet', 'mobile wallets', 'software wallet', 'software wallets', 'wallet extension'],
    related: ['cold-storage', 'hardware-wallet', 'phishing'],
  },
  {
    slug: 'know-your-customer',
    term: 'Know your customer (KYC)',
    short: 'The identity checks an exchange must do before you can buy, such as photo ID and proof of address.',
    body: [
      'Canadian platforms must verify who you are under FINTRAC rules. That usually means a photo of your ID, a selfie and sometimes proof of address or of where your money comes from.',
      'Your identity is then linked to what you buy and to the addresses you withdraw to.',
    ],
    matches: ['KYC', 'know your customer', 'identity verification'],
    related: ['fintrac', 'exchange'],
  },
  {
    slug: 'layer-2',
    term: 'Layer 2',
    short: 'A network built on top of a blockchain to make transactions cheaper and faster, while relying on the main chain for security.',
    body: [
      'Arbitrum, Optimism and Base are layer 2 networks for Ethereum. The Lightning Network is a layer 2 for Bitcoin.',
      'Tokens on a layer 2 are on a different network from the same tokens on the main chain. When you withdraw from an exchange, pick the network your wallet expects.',
    ],
    matches: ['layer 2', 'layer-2', 'layer twos', 'L2', 'L2s', 'rollup', 'rollups'],
    related: ['ethereum', 'bridge', 'gas-fee', 'network'],
  },
  {
    slug: 'limit-order',
    term: 'Limit order',
    short: 'An order to buy or sell only at the price you set or better.',
    body: [
      'A limit order waits until the market reaches your price. It may fill partly, fully or not at all.',
      'On many exchanges, limit orders pay lower fees than market orders.',
    ],
    matches: ['limit order', 'limit orders'],
    related: ['market-order', 'spread'],
  },
  {
    slug: 'liquidity',
    term: 'Liquidity',
    short: 'How easily you can buy or sell an asset without moving its price.',
    body: [
      'Large coins on big exchanges usually have deep liquidity. Small tokens can have so few buyers that a modest sale drops the price sharply.',
      'On a decentralized exchange, liquidity sits in pools funded by users, who earn a share of fees for providing it.',
    ],
    matches: ['liquidity', 'liquidity pool', 'liquidity pools'],
    related: ['slippage', 'decentralized-exchange', 'market-cap'],
  },
  {
    slug: 'market-cap',
    term: 'Market cap',
    short: 'The price of a coin multiplied by how many coins are in circulation.',
    body: [
      'Market cap gives a rough sense of size, but a small amount of trading can move the price of a thinly traded coin, and with it the market cap.',
      'It is not money anyone has invested, and it says nothing about whether a project is useful or safe.',
    ],
    matches: ['market cap', 'market caps', 'market capitalization'],
    related: ['liquidity', 'altcoin', 'volatility'],
  },
  {
    slug: 'market-order',
    term: 'Market order',
    short: 'An order to buy or sell right away at the best price available.',
    body: [
      'A market order fills immediately, but you take whatever the order book offers at that moment, which can be worse than the price you saw on a fast-moving day.',
      'Simple "buy" buttons in many apps place market orders and often add a spread on top of the fee.',
    ],
    matches: ['market order', 'market orders'],
    related: ['limit-order', 'spread', 'slippage'],
  },
  {
    slug: 'memo',
    term: 'Memo or destination tag',
    short: 'An extra code some networks and exchanges need with a deposit so it reaches the right account.',
    body: [
      'Networks such as XRP Ledger and Stellar, and some exchange deposit addresses, share one address between many customers. The memo or tag tells the exchange the deposit is yours.',
      'If a deposit screen shows a memo or tag, include it exactly. Without it, recovering the funds can take weeks or fail.',
    ],
    matches: ['memo', 'memos', 'destination tag', 'destination tags'],
    related: ['wallet-address', 'network'],
  },
  {
    slug: 'network',
    term: 'Network',
    short: 'The blockchain a transfer travels on. Sending a token on the wrong network can lose it.',
    body: [
      'USDC, for example, exists on Ethereum, Solana and several layer 2 networks. When you withdraw from an exchange, it asks which network to use, and the receiving wallet must support the same one.',
      'Send a small test amount first whenever you use a new address or network.',
    ],
    matches: ['wrong network', 'withdrawal network', 'deposit network'],
    related: ['blockchain', 'layer-2', 'memo', 'wallet-address'],
  },
  {
    slug: 'nft',
    term: 'NFT',
    short: 'A non-fungible token: a unique token on a blockchain that points to a piece of art, a ticket or another item.',
    body: [
      'Owning an NFT means controlling the token. It does not always give you copyright or the file itself, which is often stored elsewhere.',
      'Many NFTs have little or no resale market. Fake collections and phishing links are common.',
    ],
    matches: ['NFT', 'NFTs', 'non-fungible token', 'non-fungible tokens'],
    related: ['token', 'smart-contract', 'phishing'],
  },
  {
    slug: 'phishing',
    term: 'Phishing',
    short: 'Fake websites, messages and support agents that trick you into giving up your recovery phrase or signing a harmful transaction.',
    body: [
      'Common tricks include copycat wallet sites, fake airdrops, and "support" accounts that message you first. No real company will ever ask for your recovery phrase.',
      'Bookmark the sites you use, read what you are signing and never type your recovery phrase into a website.',
    ],
    matches: ['phishing', 'phishing site', 'phishing sites', 'phishing link', 'phishing links'],
    related: ['recovery-phrase', 'token-approval', 'airdrop'],
  },
  {
    slug: 'private-key',
    term: 'Private key',
    short: 'The secret that lets you move crypto. Whoever has it controls the funds.',
    body: [
      'Your wallet creates private keys from your recovery phrase and uses them to sign transactions. You back up the phrase, not each key.',
      'Never share a key or recovery phrase. If you lose your keys or recovery words, you can lose your crypto.',
    ],
    matches: ['private key', 'private keys'],
    related: ['public-key', 'recovery-phrase', 'self-custody'],
  },
  {
    slug: 'proof-of-stake',
    term: 'Proof of stake',
    short: 'A way to secure a blockchain where validators lock up coins and can lose some of them for breaking the rules.',
    body: [
      'Ethereum and Solana use proof of stake. Validators are chosen to add blocks in proportion to what they have staked, and earn rewards for doing it honestly.',
      'It uses far less energy than proof of work, with different trade-offs in how stake is spread across holders.',
    ],
    matches: ['proof of stake', 'proof-of-stake'],
    related: ['staking', 'validator', 'proof-of-work'],
  },
  {
    slug: 'proof-of-work',
    term: 'Proof of work',
    short: 'A way to secure a blockchain where miners spend computing energy to add blocks. Bitcoin uses it.',
    body: [
      'Because each block costs energy to produce, rewriting past blocks would mean redoing that work faster than the rest of the network, which makes the record expensive to attack.',
      'Miners earn new coins and fees for each block they add.',
    ],
    matches: ['proof of work', 'proof-of-work', 'mining', 'miners'],
    related: ['bitcoin', 'proof-of-stake'],
  },
  {
    slug: 'public-key',
    term: 'Public key',
    short: 'The shareable half of a key pair. Your wallet uses it to create the addresses people send crypto to.',
    body: [
      'A public key is made from a private key, but the private key cannot be worked out from it.',
      'Sharing an address is safe. It shows what was sent to it, but it cannot be used to spend.',
    ],
    matches: ['public key', 'public keys'],
    related: ['private-key', 'wallet-address'],
  },
  {
    slug: 'recovery-phrase',
    term: 'Recovery phrase',
    short: 'A list of 12 or 24 words that can restore your wallet and everything in it. Also called a seed phrase.',
    body: [
      'Your wallet shows the words once when you set it up. Write them down in order, on paper or metal, and store them somewhere safe and private. Anyone who sees them can take your crypto.',
      'Never photograph them, store them in the cloud or type them into a website. If you lose your keys or recovery words, you can lose your crypto.',
    ],
    matches: ['recovery phrase', 'recovery phrases', 'seed phrase', 'seed phrases', 'recovery words', 'seed words', 'secret recovery phrase', 'mnemonic'],
    related: ['private-key', 'hardware-wallet', 'self-custody', 'phishing'],
  },
  {
    slug: 'self-custody',
    term: 'Self-custody',
    short: 'Holding the keys to your own crypto in a wallet you control, instead of leaving it with a company.',
    body: [
      'With self-custody, no one can freeze your funds for you, and you can use DeFi apps directly. You also carry the responsibility: there is no support line to reset a lost key.',
      'Start with a small amount, practise restoring from your recovery phrase, then move more. If you lose your keys or recovery words, you can lose your crypto.',
    ],
    matches: ['self-custody', 'self custody', 'self-custodial', 'non-custodial'],
    related: ['custodial', 'hardware-wallet', 'recovery-phrase', 'cold-storage'],
  },
  {
    slug: 'slippage',
    term: 'Slippage',
    short: 'The difference between the price you expected for a trade and the price you got.',
    body: [
      'Slippage happens when the price moves before your order fills, or when your order is large compared with the liquidity available.',
      'Decentralized exchanges let you set a maximum slippage. A very high setting can leave you exposed to a much worse price.',
    ],
    matches: ['slippage'],
    related: ['liquidity', 'decentralized-exchange', 'market-order'],
  },
  {
    slug: 'smart-contract',
    term: 'Smart contract',
    short: 'A program on a blockchain that runs exactly as written, such as a token, a swap pool or a lending app.',
    body: [
      'Smart contracts let apps run without a company in the middle. Once deployed, many cannot be changed, so bugs can be costly.',
      'Interacting with a contract means signing a transaction from your wallet. Read what you are approving before you sign.',
    ],
    matches: ['smart contract', 'smart contracts', 'contract address'],
    related: ['ethereum', 'defi', 'token-approval'],
  },
  {
    slug: 'solana',
    term: 'Solana',
    short: 'A fast, low-fee proof-of-stake blockchain. Its currency is SOL.',
    body: [
      'Solana hosts tokens, stablecoins and DeFi apps, and uses its own wallets and address format. You need a little SOL to pay fees, even to move other tokens.',
      'Tokens on Solana cannot be sent to an Ethereum address, and the reverse. Check the network on every transfer.',
    ],
    matches: ['solana', 'SOL'],
    related: ['proof-of-stake', 'network', 'gas-fee'],
  },
  {
    slug: 'spread',
    term: 'Spread',
    short: 'The gap between the price to buy and the price to sell at the same moment.',
    body: [
      'Some apps advertise low or no fees but build their charge into the spread. Compare the price you are offered with the market price to see the real cost.',
      'A wide spread costs you on the way in and again on the way out.',
    ],
    matches: ['the spread', 'a spread', 'spreads', 'bid-ask spread', 'price spread'],
    related: ['market-order', 'exchange'],
  },
  {
    slug: 'stablecoin',
    term: 'Stablecoin',
    short: 'A token designed to keep a steady value, usually one US or Canadian dollar.',
    body: [
      'Most stablecoins, such as USDC, are backed by cash and short-term government debt held by the issuer. People use them to move dollars between exchanges and apps, or to step out of more volatile coins.',
      'A stablecoin is only as reliable as its issuer and its reserves, and it can trade below its target. It is not a bank deposit and is not covered by deposit insurance.',
    ],
    matches: ['stablecoin', 'stablecoins'],
    related: ['usdc', 'token', 'volatility'],
  },
  {
    slug: 'staking',
    term: 'Staking',
    short: 'Locking up coins to help run a proof-of-stake network, in return for rewards.',
    body: [
      'You can stake through an exchange, through a staking service or by delegating to a validator from your own wallet. Staked coins can take days or weeks to become available again.',
      'Rewards are not guaranteed, and a validator that breaks the rules can lose part of the stake. Rewards can count as income for tax; check current CRA guidance.',
    ],
    matches: ['staking', 'staked', 'stake your', 'staking rewards'],
    related: ['proof-of-stake', 'validator', 'defi'],
  },
  {
    slug: 'tax-software',
    term: 'Crypto tax software',
    short: 'Apps that import your exchange and wallet history and work out your adjusted cost base and gains for each asset.',
    body: [
      'You connect exchanges by API or upload their exports, add your wallet addresses and the software matches buys, sales and transfers between your own accounts.',
      'Check the results. Missing transfers often show up as false gains. This is general information, not tax advice.',
    ],
    matches: ['tax software', 'crypto tax software', 'tax tool', 'tax tools'],
    related: ['adjusted-cost-base', 'capital-gain', 'disposition'],
  },
  {
    slug: 'token',
    term: 'Token',
    short: 'A crypto asset that lives on another blockchain, such as USDC on Ethereum, rather than running its own network.',
    body: [
      'Anyone can create a token with a smart contract, and a token can copy a real project\'s name and logo. The contract address is what identifies the real one.',
      'Coins such as bitcoin, ether and SOL pay the fees on their own networks. Tokens use those networks and need the native coin for fees.',
    ],
    matches: ['token', 'tokens'],
    related: ['smart-contract', 'stablecoin', 'altcoin'],
  },
  {
    slug: 'token-approval',
    term: 'Token approval',
    short: 'Permission you give a smart contract to move a token from your wallet, often needed before a swap.',
    body: [
      'Approvals can be for an exact amount or unlimited. An unlimited approval to a malicious or hacked contract lets it drain that token later without asking again.',
      'Approve only what you need, and revoke old approvals with a revoke tool or your wallet\'s settings.',
    ],
    matches: ['token approval', 'token approvals', 'unlimited approval', 'unlimited approvals'],
    related: ['smart-contract', 'phishing', 'hot-wallet'],
  },
  {
    slug: 'usdc',
    term: 'USDC',
    short: 'A US-dollar stablecoin issued by Circle, backed by cash and short-term US government debt.',
    body: [
      'USDC exists on many networks, including Ethereum, Solana and several layer 2 networks. When you send it, the network matters as much as the address.',
      'Like any stablecoin, it depends on its issuer and reserves, and it is not covered by deposit insurance.',
    ],
    matches: ['USDC'],
    related: ['stablecoin', 'network', 'token'],
  },
  {
    slug: 'validator',
    term: 'Validator',
    short: 'A computer that stakes coins to check transactions and add blocks on a proof-of-stake network.',
    body: [
      'Validators earn rewards for honest work and can lose part of their stake, called slashing, for breaking the rules or going offline in some networks.',
      'When you delegate or stake through a service, you choose whose validator does this work for you.',
    ],
    matches: ['validator', 'validators', 'slashing'],
    related: ['proof-of-stake', 'staking'],
  },
  {
    slug: 'volatility',
    term: 'Volatility',
    short: 'How far and how fast a price moves. Crypto prices can fall fast and you can lose money.',
    body: [
      'Crypto prices often move more in a day than many stocks move in a month. Smaller coins usually swing more than larger ones.',
      'Only put in what you could afford to see fall sharply, and plan for drops before they happen.',
    ],
    matches: ['volatility', 'volatile'],
    related: ['stablecoin', 'dollar-cost-averaging', 'market-cap'],
  },
  {
    slug: 'wallet-address',
    term: 'Wallet address',
    short: 'A string of letters and numbers, or a QR code, that tells someone where to send crypto to you on a given network.',
    body: [
      'Each network has its own address format. An Ethereum address can also receive tokens on Ethereum layer 2 networks, but a Solana address is different.',
      'Transfers cannot be pulled back. Check the first and last few characters, confirm the network and test with a small amount first.',
    ],
    matches: ['wallet address', 'wallet addresses', 'receive address', 'receiving address', 'deposit address', 'deposit addresses'],
    related: ['network', 'memo', 'public-key'],
  },
  {
    slug: 'wrapped-token',
    term: 'Wrapped token',
    short: 'A token on one blockchain that stands in for an asset from another, such as bitcoin represented on Ethereum.',
    body: [
      'Wrapped tokens let you use an asset in apps on a different chain. The original is held by a custodian or a bridge, and the wrapped version is only as safe as whoever holds it.',
      'Wrapped ether (WETH) is a special case: a token version of ether on Ethereum itself, used by some apps.',
    ],
    matches: ['wrapped token', 'wrapped tokens', 'WBTC', 'WETH', 'wrapped bitcoin', 'wrapped ether'],
    related: ['bridge', 'token', 'custodial'],
  },
];
