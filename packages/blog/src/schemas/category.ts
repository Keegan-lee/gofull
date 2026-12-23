import { TagIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';
import { translationsField } from './translations';

export const categoryType = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  icon: TagIcon,
  description: 'Document id is category-{slug} and must not contain a dot.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title', maxLength: 64 },
      validation: (rule) =>
        rule.required().custom((slug) => {
          const current = slug?.current;
          if (!current) return 'A slug is required.';
          if (current.includes('.')) return 'A slug must not contain a dot.';
          return true;
        }),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 4,
      description: 'Required. 400 characters at most.',
      validation: (rule) => rule.required().max(400),
    }),
    defineField({
      name: 'kind',
      type: 'string',
      description: 'Named rail or standard hub.',
      options: { list: [{ title: 'Standard', value: 'standard' }], layout: 'radio' },
      initialValue: 'standard',
    }),
    defineField({
      name: 'order',
      type: 'number',
      description: 'Display order for the rail on the index page.',
      validation: (rule) => rule.integer().min(1),
    }),
    defineField({
      name: 'defaultCta',
      title: 'Default CTA',
      type: 'reference',
      to: [{ type: 'cta' }],
      description: 'Fallback CTA for posts in this category.',
    }),
    defineField({
      name: 'sidebarCta',
      title: 'Sidebar CTA',
      type: 'object',
      description: 'Override CTA card in the post sidebar.',
      fields: [
        defineField({ name: 'eyebrow', type: 'string' }),
        defineField({ name: 'heading', type: 'string' }),
        defineField({ name: 'body', type: 'text', rows: 2 }),
        defineField({ name: 'ctaLabel', type: 'string' }),
        defineField({ name: 'ctaUrl', type: 'string' }),
        defineField({ name: 'secondaryLabel', type: 'string' }),
        defineField({ name: 'secondaryUrl', type: 'string' }),
        defineField({
          name: 'tone',
          type: 'string',
          options: { list: ['green', 'blue', 'orange', 'purple'] },
          initialValue: 'green',
        }),
      ],
    }),
    defineField({
      name: 'railHidden',
      title: 'Hide rail',
      type: 'boolean',
      description: 'Hides the rail on the blog index without deleting the category.',
      initialValue: false,
    }),
    defineField({ name: 'seo', type: 'seo' }),
    translationsField(() => [
      defineField({ name: 'title', type: 'string' }),
      defineField({ name: 'description', type: 'text', rows: 3, validation: (rule) => rule.max(400) }),
      defineField({
        name: 'sidebarCta',
        title: 'Sidebar CTA',
        type: 'object',
        fields: [
          defineField({ name: 'eyebrow', type: 'string' }),
          defineField({ name: 'heading', type: 'string' }),
          defineField({ name: 'body', type: 'text', rows: 2 }),
          defineField({ name: 'ctaLabel', type: 'string' }),
          defineField({ name: 'secondaryLabel', type: 'string' }),
        ],
      }),
    ]),
  ],
  preview: {
    select: { title: 'title', subtitle: 'kind' },
  },
});
