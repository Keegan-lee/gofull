import { LinkIcon } from '@sanity/icons';
import { defineArrayMember, defineField, defineType } from 'sanity';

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
      name: 'countries',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'country' }],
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
  ],
  preview: {
    select: { title: 'name', subtitle: 'kind' },
  },
});
