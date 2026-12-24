import { UserIcon } from '@sanity/icons';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { translationsField } from './translations';

export const authorType = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  icon: UserIcon,
  description: 'Document id is author-{slug} and must not contain a dot.',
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
      validation: (rule) =>
        rule.required().custom((slug) => {
          const current = slug?.current;
          if (!current) return 'A slug is required.';
          if (current.includes('.')) return 'A slug must not contain a dot.';
          return true;
        }),
    }),
    defineField({
      name: 'role',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bio',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'credentials',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'avatar',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', type: 'string', title: 'Alt text' }),
      ],
    }),
    defineField({
      name: 'links',
      type: 'object',
      fields: [
        defineField({ name: 'site', type: 'url' }),
        defineField({ name: 'twitter', type: 'url' }),
        defineField({ name: 'linkedin', type: 'url' }),
      ],
    }),
    defineField({
      name: 'isAi',
      title: 'AI persona',
      type: 'boolean',
      initialValue: false,
    }),
    translationsField(() => [
      defineField({ name: 'role', type: 'string' }),
      defineField({ name: 'bio', type: 'text', rows: 3 }),
    ]),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role' },
  },
});
