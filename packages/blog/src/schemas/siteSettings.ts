import { CogIcon } from '@sanity/icons';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  description: 'Global site configuration. Only one document per dataset.',
  fields: [
    defineField({
      name: 'siteName',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'siteUrl',
      type: 'url',
      description: 'Canonical origin (e.g. https://gofullcrypto.com).',
      validation: (rule) => rule.required().uri({ scheme: ['https'] }),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'publisher',
      type: 'string',
      description: 'Legal publisher name.',
    }),
    defineField({
      name: 'logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'sameAs',
      type: 'array',
      of: [defineArrayMember({ type: 'url' })],
      description: 'Social and sister-site profiles for Organization JSON-LD.',
    }),
    defineField({
      name: 'relatedLink',
      type: 'array',
      of: [defineArrayMember({ type: 'url' })],
      description: 'Related sites for cross-linking (e.g. sister brands).',
    }),
    defineField({
      name: 'defaultCountry',
      type: 'reference',
      to: [{ type: 'country' }],
      description: 'Fallback country when geo detection is unavailable.',
    }),
  ],
  preview: {
    select: { title: 'siteName' },
  },
});
