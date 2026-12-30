import { LinkIcon } from '@sanity/icons';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { translationsField } from './translations';

export const partnerType = defineType({
  name: 'partner',
  title: 'Partner',
  type: 'document',
  icon: LinkIcon,
  description: 'Affiliate partner with country-aware redirect URLs.',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'name', maxLength: 64 },
      description: 'Used in /go/[partner] redirect route.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      type: 'string',
      options: {
        list: [
          { title: 'Exchange', value: 'exchange' },
          { title: 'Hardware Wallet', value: 'hardware-wallet' },
          { title: 'Tax Software', value: 'tax-software' },
          { title: 'Custody', value: 'custody' },
          { title: 'DeFi', value: 'defi' },
          { title: 'Education', value: 'education' },
          { title: 'Fiat money / payments', value: 'fiat' },
          { title: 'Other', value: 'other' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'affiliateUrl',
      title: 'Affiliate URL',
      type: 'url',
      description: 'Primary affiliate link. Leave blank for placeholder partners.',
      validation: (rule) =>
        rule.uri({ scheme: ['https'], allowRelative: false }),
    }),
    defineField({
      name: 'bitcoinOnly',
      title: 'Bitcoin-only',
      type: 'boolean',
      description: 'If true, this partner is appropriate for Bitcoin-only sites.',
      initialValue: false,
    }),
    defineField({
      name: 'disclosureText',
      title: 'Disclosure text',
      type: 'text',
      rows: 2,
      description: 'Custom affiliate disclosure for this partner.',
    }),
    defineField({
      name: 'globalAvailable',
      title: 'Available globally',
      type: 'boolean',
      description:
        'True if this partner serves visitors globally, e.g. hardware wallets or global tax tools.',
      initialValue: false,
    }),
    defineField({
      name: 'countries',
      description: 'Countries this partner is set up for with its default affiliate URL.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'country' }],
        }),
      ],
    }),
    defineField({
      name: 'countryOverrides',
      title: 'Country overrides',
      type: 'array',
      description:
        'Per-country settings. Give a country its own affiliate URL, or switch the partner off in that country.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'countryOverride',
          title: 'Country override',
          fields: [
            defineField({
              name: 'country',
              type: 'reference',
              to: [{ type: 'country' }],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'affiliateUrl',
              title: 'Affiliate URL for this country',
              type: 'url',
              description: 'Optional. Leave blank to use the default affiliate URL.',
              validation: (rule) => rule.uri({ scheme: ['https'], allowRelative: false }),
            }),
            defineField({
              name: 'enabled',
              title: 'Enabled in this country',
              type: 'boolean',
              description: 'Turn off to hide this partner and 404 its /go link for visitors from this country.',
              initialValue: true,
            }),
            defineField({
              name: 'note',
              type: 'string',
              description: 'Internal note, e.g. which affiliate program this link belongs to.',
            }),
          ],
          preview: {
            select: { title: 'country.name', code: 'country.code', enabled: 'enabled', url: 'affiliateUrl' },
            prepare: ({ title, code, enabled, url }) => ({
              title: title ?? code ?? 'Country',
              subtitle: [enabled === false ? 'Disabled' : 'Enabled', url ? 'own URL' : 'default URL'].join(', '),
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'logo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', type: 'string', title: 'Alt text' }),
      ],
    }),
    translationsField(() => [
      defineField({ name: 'disclosureText', title: 'Disclosure text', type: 'text', rows: 2 }),
    ]),
  ],
  preview: {
    select: { title: 'name', subtitle: 'kind' },
  },
});
