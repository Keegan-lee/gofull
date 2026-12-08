import { EarthGlobeIcon } from '@sanity/icons';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const countryType = defineType({
  name: 'country',
  title: 'Country',
  type: 'document',
  icon: EarthGlobeIcon,
  description: 'Country with default CTAs and curated partner list.',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'code',
      type: 'string',
      description: 'ISO 3166-1 alpha-2 code (e.g. CA, US).',
      validation: (rule) => rule.required().length(2).uppercase(),
    }),
    defineField({
      name: 'defaultCta',
      title: 'Default CTA',
      type: 'reference',
      to: [{ type: 'cta' }],
      description: 'Fallback CTA for posts targeting this country.',
    }),
    defineField({
      name: 'partners',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'partner' }],
        }),
      ],
      description: 'Curated partner list for this country.',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'code' },
  },
});
