/**
 * Seed script for Canada partners, country, and default CTAs.
 *
 * Prefer the Doppler-backed scripts (never run in CI):
 *   pnpm seed:crypto
 *   pnpm seed:bitcoin
 *
 * Or manually with a write token:
 *   SANITY_API_WRITE_TOKEN=<token> pnpm exec tsx scripts/seed.ts --project <projectId> --dataset <dataset>
 *
 * Args:
 *   --project  Sanity project ID (falls back to NEXT_PUBLIC_SANITY_PROJECT_ID)
 *   --dataset  Dataset name (falls back to NEXT_PUBLIC_SANITY_DATASET, then "production")
 *   --dry-run  Print mutations without applying
 */

import { createClient } from '@sanity/client';

const args = process.argv.slice(2);
function getArg(name: string, fallback?: string): string {
  const idx = args.indexOf(`--${name}`);
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  if (fallback !== undefined) return fallback;
  throw new Error(`Missing required argument: --${name}`);
}

const dryRun = args.includes('--dry-run');
const projectId = getArg('project', process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
const dataset = getArg(
  'dataset',
  process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
);
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!token) {
  console.error('SANITY_API_WRITE_TOKEN is required. Set it as an environment variable.');
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});

interface ISeedDocument {
  _id: string;
  _type: string;
  [key: string]: unknown;
}

const canada: ISeedDocument = {
  _id: 'country-ca',
  _type: 'country',
  name: 'Canada',
  code: 'CA',
  defaultCta: { _type: 'reference', _ref: 'cta-default-exchange' },
  partners: [
    { _type: 'reference', _ref: 'partner-shakepay', _key: 'shakepay' },
    { _type: 'reference', _ref: 'partner-bull-bitcoin', _key: 'bull-bitcoin' },
    { _type: 'reference', _ref: 'partner-bitbox', _key: 'bitbox' },
    { _type: 'reference', _ref: 'partner-bitkey', _key: 'bitkey' },
    { _type: 'reference', _ref: 'partner-koinly', _key: 'koinly' },
  ],
};

const defaultCta: ISeedDocument = {
  _id: 'cta-default-exchange',
  _type: 'cta',
  name: 'Default Exchange CTA',
  slug: { _type: 'slug', current: 'default-exchange' },
  heading: 'Ready to buy crypto?',
  body: 'Sign up with a trusted Canadian exchange and start your crypto journey today.',
  ctaLabel: 'Get started',
  ctaUrl: '/go/shakepay',
  tone: 'green',
  isDefault: true,
};

const partners: ISeedDocument[] = [
  {
    _id: 'partner-shakepay',
    _type: 'partner',
    name: 'Shakepay',
    slug: { _type: 'slug', current: 'shakepay' },
    kind: 'exchange',
    affiliateUrl: 'https://shakepay.me/r/YDI307F',
    bitcoinOnly: false,
    disclosureText: 'We may earn a commission when you sign up through our Shakepay referral link.',
    countries: [{ _type: 'reference', _ref: 'country-ca' }],
  },
  {
    _id: 'partner-bull-bitcoin',
    _type: 'partner',
    name: 'Bull Bitcoin',
    slug: { _type: 'slug', current: 'bull-bitcoin' },
    kind: 'exchange',
    // TODO: Replace with real affiliate URL when available
    affiliateUrl: 'https://www.bullbitcoin.com/?ref=TODO_PLACEHOLDER',
    bitcoinOnly: true,
    disclosureText: 'We may earn a commission when you sign up through our Bull Bitcoin referral link.',
    countries: [{ _type: 'reference', _ref: 'country-ca' }],
  },
  {
    _id: 'partner-bitbox',
    _type: 'partner',
    name: 'BitBox',
    slug: { _type: 'slug', current: 'bitbox' },
    kind: 'hardware-wallet',
    affiliateUrl: 'https://shiftcrypto.ch/bitbox02/?ref=WPrBlYP2lk',
    bitcoinOnly: false,
    disclosureText: 'We may earn a commission when you purchase a BitBox through our referral link. GoFullBitcoin recommends the Bitcoin-only edition.',
    countries: [{ _type: 'reference', _ref: 'country-ca' }],
  },
  {
    _id: 'partner-bitkey',
    _type: 'partner',
    name: 'Bitkey',
    slug: { _type: 'slug', current: 'bitkey' },
    kind: 'hardware-wallet',
    // TODO: Replace with real affiliate URL when available
    affiliateUrl: 'https://bitkey.world/?ref=TODO_PLACEHOLDER',
    bitcoinOnly: true,
    disclosureText: 'We may earn a commission when you purchase a Bitkey through our referral link.',
    countries: [{ _type: 'reference', _ref: 'country-ca' }],
  },
  {
    _id: 'partner-koinly',
    _type: 'partner',
    name: 'Koinly',
    slug: { _type: 'slug', current: 'koinly' },
    kind: 'tax-software',
    affiliateUrl: 'https://koinly.io/?via=55587D0B',
    bitcoinOnly: false,
    disclosureText: 'We may earn a commission when you sign up for Koinly through our referral link.',
    countries: [{ _type: 'reference', _ref: 'country-ca' }],
  },
];

const allDocuments = [defaultCta, canada, ...partners];

async function seed() {
  console.log(`\nSeeding ${allDocuments.length} documents into ${projectId}/${dataset}...`);
  if (dryRun) {
    console.log('DRY RUN — no changes will be made.\n');
    for (const doc of allDocuments) {
      console.log(`  Would create/replace: ${doc._id} (${doc._type})`);
    }
    console.log('\nDone (dry run).');
    return;
  }

  const transaction = client.transaction();
  for (const doc of allDocuments) {
    transaction.createOrReplace(doc);
  }

  const result = await transaction.commit();
  console.log(`Committed ${result.results.length} documents.`);
  console.log('\nSeeded documents:');
  for (const doc of allDocuments) {
    console.log(`  ✓ ${doc._id} (${doc._type}: ${doc.name ?? ''})`);
  }
  console.log('\nNote: Shakepay, BitBox, and Koinly have real affiliate URLs.');
  console.log('Bull Bitcoin and Bitkey URLs are TODO placeholders.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
