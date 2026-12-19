/**
 * Seed script for Canada partners, the country, per-site default CTAs,
 * pillar categories, and site settings.
 *
 * Prefer the Doppler-backed scripts (never run in CI):
 *   pnpm seed:crypto -- --dry-run
 *   pnpm seed:bitcoin -- --dry-run
 *
 * Or manually with a write token:
 *   SANITY_API_WRITE_TOKEN=<token> pnpm exec tsx scripts/seed.ts --site crypto --project <projectId> --dataset <dataset>
 *
 * Args:
 *   --site     crypto | bitcoin. Inferred from the Sanity project ID when omitted.
 *   --project  Sanity project ID (falls back to NEXT_PUBLIC_SANITY_PROJECT_ID)
 *   --dataset  Dataset name (falls back to NEXT_PUBLIC_SANITY_DATASET, then "production")
 *   --dry-run  Print the full documents that would be written, without writing.
 *              Does not need SANITY_API_WRITE_TOKEN.
 *
 * Writes use createIfNotExists, so documents that already exist in Sanity
 * (for example edits made in Studio) are never overwritten.
 */

import { createClient } from '@sanity/client';

type TSite = 'crypto' | 'bitcoin';

/** Sanity project IDs per site (see README "Sanity Projects"). */
const PROJECT_SITES: Record<string, TSite> = {
  e4q5r5bt: 'crypto',
  y0d5k4bx: 'bitcoin',
};

const args = process.argv.slice(2);

function getArg(name: string): string | undefined {
  const idx = args.indexOf(`--${name}`);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--')) return args[idx + 1];
  const inline = args.find((a) => a.startsWith(`--${name}=`));
  return inline ? inline.slice(name.length + 3) : undefined;
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const dryRun = args.includes('--dry-run');
const dataset = getArg('dataset') ?? process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';

/** Known project ID for a --site value, used only by --dry-run when no project is configured. */
function projectForSiteArg(): string | undefined {
  const requested = getArg('site');
  if (!dryRun || !requested) return undefined;
  return Object.keys(PROJECT_SITES).find((id) => PROJECT_SITES[id] === requested);
}

const projectId =
  getArg('project') ?? process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? projectForSiteArg();

if (!projectId) {
  fail('Missing Sanity project ID: pass --project or set NEXT_PUBLIC_SANITY_PROJECT_ID.');
}

function resolveSite(): TSite {
  const requested = getArg('site');
  const fromProject = PROJECT_SITES[projectId as string];
  if (requested !== undefined) {
    if (requested !== 'crypto' && requested !== 'bitcoin') {
      fail(`Unknown --site '${requested}' (expected crypto or bitcoin).`);
    }
    if (fromProject && fromProject !== requested) {
      fail(
        `--site ${requested} does not match Sanity project ${projectId}, which belongs to ${fromProject}. Refusing to seed the wrong site.`,
      );
    }
    return requested;
  }
  if (fromProject) return fromProject;
  return fail(
    `Cannot tell which site to seed: pass --site crypto or --site bitcoin (project ${projectId} is not a known GoFull project).`,
  );
}

const site = resolveSite();

interface ISeedDocument {
  _id: string;
  _type: string;
  [key: string]: unknown;
}

interface IRef {
  _type: 'reference';
  _ref: string;
  _key?: string;
}

const ref = (id: string, key?: string): IRef => ({
  _type: 'reference',
  _ref: id,
  ...(key ? { _key: key } : {}),
});

const slug = (current: string) => ({ _type: 'slug', current });

const CANADA_ID = 'country-ca';
const DEFAULT_CTA_ID = 'cta-default';

const AFFILIATE_DISCLOSURE =
  'We earn a commission if you sign up through this link. It costs you nothing extra.';

interface IPartnerSeed {
  slug: string;
  name: string;
  kind: 'exchange' | 'hardware-wallet' | 'tax-software';
  /** Real affiliate URL. Omitted when the partner has no affiliate link yet. */
  affiliateUrl?: string;
  /** True only for partners that are Bitcoin-only services. */
  bitcoinOnly: boolean;
  /** True for partners that serve visitors globally (hardware wallets, global tax tools). */
  globalAvailable?: boolean;
  disclosureText: string;
}

/**
 * Canada partners. Bull Bitcoin and Bitkey have no affiliate URL yet, so
 * affiliateUrl is left out and they stay hidden until a real link is added.
 */
const PARTNERS: IPartnerSeed[] = [
  {
    slug: 'shakepay',
    name: 'Shakepay',
    kind: 'exchange',
    affiliateUrl: 'https://shakepay.me/r/YDI307F',
    bitcoinOnly: false,
    disclosureText: AFFILIATE_DISCLOSURE,
  },
  {
    slug: 'bull-bitcoin',
    name: 'Bull Bitcoin',
    kind: 'exchange',
    bitcoinOnly: true,
    disclosureText: AFFILIATE_DISCLOSURE,
  },
  {
    slug: 'bitbox',
    name: 'BitBox',
    kind: 'hardware-wallet',
    affiliateUrl: 'https://shiftcrypto.ch/bitbox02/?ref=WPrBlYP2lk',
    // BitBox02 is sold in multi-coin and Bitcoin-only editions, so it is not marked Bitcoin-only.
    bitcoinOnly: false,
    // BitBox ships hardware wallets worldwide.
    globalAvailable: true,
    disclosureText:
      'We earn a commission if you buy through this link. It costs you nothing extra.',
  },
  {
    slug: 'bitkey',
    name: 'Bitkey',
    kind: 'hardware-wallet',
    bitcoinOnly: true,
    disclosureText:
      'We earn a commission if you buy through this link. It costs you nothing extra.',
  },
  {
    slug: 'koinly',
    name: 'Koinly',
    kind: 'tax-software',
    affiliateUrl: 'https://koinly.io/?via=55587D0B',
    // Koinly covers crypto tax broadly, so it is not marked Bitcoin-only.
    bitcoinOnly: false,
    // Koinly is a global tax tool.
    globalAvailable: true,
    disclosureText: AFFILIATE_DISCLOSURE,
  },
];

interface ICategorySeed {
  slug: string;
  title: string;
  description: string;
}

interface ISiteSeed {
  siteName: string;
  siteUrl: string;
  /**
   * Sister site for siteSettings.relatedLink. GoFullBitcoin leaves this unset:
   * it carries no site-wide link to GoFullCrypto (see the Bitcoin-only ethos in DESIGN.md).
   */
  sisterUrl?: string;
  description: string;
  cta: { heading: string; body: string; ctaLabel: string; ctaUrl: string };
  categories: ICategorySeed[];
}

/**
 * Per-site content. Category slugs match apps/<site>/src/lib/pillars.ts.
 * Copy follows DESIGN.md: sentence case, no em dashes, no exclamation marks,
 * none of the banned words, and GoFullBitcoin copy talks only about bitcoin.
 * GoFullBitcoin is pure Bitcoin-only: scarcely mention "crypto" (only "as such"
 * when contrasting what bitcoin is not), and never link to GoFullCrypto from
 * site-wide settings or chrome. A GoFullCrypto link may appear only transiently
 * inside article prose when contrasting a non-Bitcoin topic.
 */
const SITES: Record<TSite, ISiteSeed> = {
  crypto: {
    siteName: 'GoFullCrypto',
    siteUrl: 'https://gofullcrypto.com',
    sisterUrl: 'https://gofullbitcoin.com',
    description:
      'What going all in on crypto looks like in Canada: how to buy, hold and secure it, which exchanges, wallets and tax tools to use, and the risks along the way.',
    cta: {
      heading: 'Choose where you buy crypto',
      body: 'Shakepay is a Canadian exchange. Read our guides on fees and wallets before you open an account. Crypto prices can fall fast and you can lose money.',
      ctaLabel: 'Sign up with Shakepay',
      ctaUrl: '/go/shakepay',
    },
    categories: [
      {
        slug: 'start-here',
        title: 'Start here',
        description:
          'First steps for setting up your crypto life: opening an account, securing a wallet and keeping records for tax.',
      },
      {
        slug: 'buy-and-trade',
        title: 'Buy and trade',
        description:
          'Choosing an exchange, placing your first order and understanding the fees you pay.',
      },
      {
        slug: 'hold-and-secure',
        title: 'Hold and secure',
        description:
          'Wallet guides: moving coins off an exchange, hardware wallets and backing up recovery words.',
      },
      {
        slug: 'use-it',
        title: 'Use it',
        description: 'Paying with crypto, crypto cards and the apps you would use day to day.',
      },
      {
        slug: 'track-and-report',
        title: 'Track and report',
        description:
          'Keeping a record of every trade and reporting gains and losses at tax time.',
      },
      {
        slug: 'wallets',
        title: 'Wallets',
        description: 'Guides to crypto wallets, hardware wallets and backing up recovery words.',
      },
      {
        slug: 'comparisons',
        title: 'Comparisons',
        description: 'Side-by-side guides to exchanges, wallets and tax tools available in Canada.',
      },
    ],
  },
  bitcoin: {
    siteName: 'GoFullBitcoin',
    siteUrl: 'https://gofullbitcoin.com',
    description:
      'What going all in on bitcoin looks like in Canada: buying and stacking, holding your own keys, getting paid and spending, and keeping tax records.',
    cta: {
      heading: 'Follow the path from your first buy',
      body: 'The path goes from your first bitcoin buy to stacking, holding your own keys, living on bitcoin and keeping tax records.',
      ctaLabel: 'Start the path',
      ctaUrl: '/#path',
    },
    categories: [
      {
        slug: 'start',
        title: 'Start',
        description: 'Choosing where to buy bitcoin in Canada and making your first purchase.',
      },
      {
        slug: 'stack',
        title: 'Stack',
        description: 'Setting up recurring buys so you add bitcoin on a schedule you choose.',
      },
      {
        slug: 'hold-your-keys',
        title: 'Hold your keys',
        description:
          'Moving your bitcoin to a wallet where you hold the keys, and keeping your recovery words safe.',
      },
      {
        slug: 'live-on-it',
        title: 'Live on it',
        description: 'Receiving bitcoin as pay and spending it where it is accepted.',
      },
      {
        slug: 'keep-records',
        title: 'Keep records',
        description: 'Tracking each buy, sale and spend so you can report it at tax time.',
      },
      {
        slug: 'wallets',
        title: 'Wallets',
        description: 'Guides to bitcoin wallets, hardware wallets and keeping recovery words safe.',
      },
      {
        slug: 'comparisons',
        title: 'Comparisons',
        description: 'Side-by-side guides to bitcoin exchanges and wallets available in Canada.',
      },
    ],
  },
};

const siteSeed = SITES[site];

function buildDocuments(): ISeedDocument[] {
  const partners: ISeedDocument[] = PARTNERS.map((p) => ({
    _id: `partner-${p.slug}`,
    _type: 'partner',
    name: p.name,
    slug: slug(p.slug),
    kind: p.kind,
    ...(p.affiliateUrl ? { affiliateUrl: p.affiliateUrl } : {}),
    bitcoinOnly: p.bitcoinOnly,
    globalAvailable: p.globalAvailable ?? false,
    disclosureText: p.disclosureText,
    countries: [ref(CANADA_ID, 'ca')],
  }));

  const defaultCta: ISeedDocument = {
    _id: DEFAULT_CTA_ID,
    _type: 'cta',
    name: `${siteSeed.siteName} default CTA`,
    slug: slug('default-cta'),
    heading: siteSeed.cta.heading,
    body: siteSeed.cta.body,
    ctaLabel: siteSeed.cta.ctaLabel,
    ctaUrl: siteSeed.cta.ctaUrl,
    isDefault: true,
  };

  const canada: ISeedDocument = {
    _id: CANADA_ID,
    _type: 'country',
    name: 'Canada',
    code: 'CA',
    defaultCta: ref(DEFAULT_CTA_ID),
    partners: PARTNERS.map((p) => ref(`partner-${p.slug}`, p.slug)),
  };

  const categories: ISeedDocument[] = siteSeed.categories.map((c, i) => ({
    _id: `category-${c.slug}`,
    _type: 'category',
    title: c.title,
    slug: slug(c.slug),
    description: c.description,
    kind: 'standard',
    order: i + 1,
  }));

  const siteSettings: ISeedDocument = {
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteName: siteSeed.siteName,
    siteUrl: siteSeed.siteUrl,
    description: siteSeed.description,
    publisher: 'PalweFrancis Co. Inc.',
    ...(siteSeed.sisterUrl ? { relatedLink: [siteSeed.sisterUrl] } : {}),
    defaultCountry: ref(CANADA_ID),
  };

  return [defaultCta, ...partners, canada, ...categories, siteSettings];
}

/** Guards against seeding copy or links that break the site rules. */
function validate(documents: ISeedDocument[]): string[] {
  const problems: string[] = [];
  const banned = [
    'unlock', 'seamless', 'effortless', 'elevate', 'empower', 'leverage', 'harness', 'robust',
    'cutting-edge', 'game-changer', 'revolutionary', 'transformative', 'ecosystem', 'landscape',
    'journey', 'delve', 'trusted source', 'world-class', 'financial freedom', 'to the moon',
    'do your own research', 'hodl',
  ];
  const text = JSON.stringify(documents);
  if (text.includes('\u2014')) problems.push('contains an em dash');
  if (/!/.test(text.replace(/"_type":"[^"]*"/g, ''))) problems.push('contains an exclamation mark');
  for (const word of banned) {
    if (new RegExp(`\\b${word}\\b`, 'i').test(text)) problems.push(`contains banned word "${word}"`);
  }
  if (text.toUpperCase().includes('TODO_PLACEHOLDER')) problems.push('contains TODO_PLACEHOLDER');
  for (const doc of documents) {
    if (doc._type === 'partner' && typeof doc.affiliateUrl === 'string') {
      if (!doc.affiliateUrl.startsWith('https://')) problems.push(`${doc._id} affiliateUrl is not https`);
    }
  }
  if (site === 'bitcoin') {
    const copy = JSON.stringify([
      siteSeed.cta,
      siteSeed.categories,
      siteSeed.description,
    ]);
    if (/crypto/i.test(copy)) problems.push('GoFullBitcoin copy mentions crypto');
    if (/gofullcrypto/i.test(text)) problems.push('GoFullBitcoin seed links to GoFullCrypto');
  }
  return problems;
}

async function seed() {
  const documents = buildDocuments();
  const problems = validate(documents);
  if (problems.length > 0) {
    fail(`Seed documents failed validation:\n  - ${problems.join('\n  - ')}`);
  }

  console.log(
    `\nSite: ${site} (${siteSeed.siteName}). Target: ${projectId}/${dataset}. Documents: ${documents.length}.`,
  );

  if (dryRun) {
    console.log('DRY RUN: nothing will be written.\n');
    console.log(JSON.stringify(documents, null, 2));
    console.log('\nDone (dry run).');
    return;
  }

  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) {
    fail('SANITY_API_WRITE_TOKEN is required to write. Set it, or pass --dry-run.');
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: '2024-01-01',
    token,
    useCdn: false,
  });

  const existing = new Set(
    await client.fetch<string[]>('*[_id in $ids]._id', { ids: documents.map((d) => d._id) }),
  );

  const transaction = client.transaction();
  for (const doc of documents) {
    transaction.createIfNotExists(doc);
  }
  await transaction.commit();

  console.log('\nSeeded documents:');
  for (const doc of documents) {
    const status = existing.has(doc._id) ? 'kept existing' : 'created';
    console.log(`  ${status}: ${doc._id} (${doc._type})`);
  }
  const missing = PARTNERS.filter((p) => !p.affiliateUrl).map((p) => p.name);
  if (missing.length > 0) {
    console.log(
      `\nNo affiliate URL yet for: ${missing.join(', ')}. They stay hidden until a real link is added in Studio.`,
    );
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
