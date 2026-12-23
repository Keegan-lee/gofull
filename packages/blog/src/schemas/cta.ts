import { BlockElementIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';
import { translationsField } from './translations';

export const ctaType = defineType({
  name: 'cta',
  title: 'CTA',
  type: 'document',
  icon: BlockElementIcon,
  description: 'Reusable call-to-action. Resolution: post override → category default → country default.',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      description: 'Internal label (e.g. "Exchange signup CTA").',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'name', maxLength: 64 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Button label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ctaUrl',
      title: 'Button URL',
      type: 'string',
      description: 'Internal path (/pricing) or external https:// URL.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'secondaryLabel',
      type: 'string',
    }),
    defineField({
      name: 'secondaryUrl',
      type: 'string',
    }),
    defineField({
      name: 'tone',
      type: 'string',
      options: { list: ['green', 'blue', 'orange', 'purple'] },
      initialValue: 'green',
    }),
    defineField({
      name: 'isDefault',
      type: 'boolean',
      description: 'Only one CTA should be marked as default.',
      initialValue: false,
    }),
    translationsField(() => [
      defineField({ name: 'heading', type: 'string' }),
      defineField({ name: 'body', type: 'text', rows: 3 }),
      defineField({ name: 'ctaLabel', title: 'Button label', type: 'string' }),
      defineField({ name: 'secondaryLabel', title: 'Secondary label', type: 'string' }),
    ]),
  ],
  preview: {
    select: { title: 'name', subtitle: 'ctaLabel' },
  },
});
