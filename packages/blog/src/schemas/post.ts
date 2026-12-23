import { DocumentTextIcon } from '@sanity/icons';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { LANGUAGE_OPTIONS } from './translations';

/**
 * Body block members shared across all GoFull sites.
 * Based on Keegan-lee/bolt.news blocks pattern.
 */
export const bodyMembers = [
  defineArrayMember({
    type: 'block',
    styles: [
      { title: 'Normal', value: 'normal' },
      { title: 'H2', value: 'h2' },
      { title: 'H3', value: 'h3' },
      { title: 'H4', value: 'h4' },
      { title: 'Quote', value: 'blockquote' },
    ],
    marks: {
      decorators: [
        { title: 'Bold', value: 'strong' },
        { title: 'Italic', value: 'em' },
        { title: 'Code', value: 'code' },
      ],
      annotations: [
        {
          name: 'link',
          type: 'object',
          title: 'Link',
          fields: [
            defineField({ name: 'href', type: 'url', title: 'URL' }),
            defineField({
              name: 'sponsored',
              type: 'boolean',
              title: 'Affiliate/sponsored',
              initialValue: false,
            }),
          ],
        },
      ],
    },
  }),
  defineArrayMember({
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({ name: 'alt', type: 'string', title: 'Alt text', validation: (rule) => rule.required() }),
      defineField({ name: 'caption', type: 'string', title: 'Caption' }),
    ],
  }),
];

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  icon: DocumentTextIcon,
  description:
    'Public only when published and live is true. live defaults to false. Those are two switches.',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'publishing', title: 'Publishing' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'content',
      description: '50–60 characters, maximum 70.',
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 64 },
      validation: (rule) =>
        rule.required().custom((slug) => {
          const current = slug?.current;
          if (!current) return 'A slug is required.';
          if (current.includes('.')) return 'A slug must not contain a dot.';
          if (current.length > 64) return 'A slug is at most 64 characters.';
          const reserved = ['authors', 'tag', 'preview', 'page', 'go'];
          if (reserved.includes(current)) return 'This slug is reserved.';
          return true;
        }),
    }),
    defineField({
      name: 'language',
      type: 'string',
      group: 'content',
      description: 'The language this post is written in. English posts live at /blog, the others at /fr/blog, /es/blog and /hi/blog.',
      options: { list: LANGUAGE_OPTIONS, layout: 'radio', direction: 'horizontal' },
      initialValue: 'en',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'translationOf',
      title: 'Translation of',
      type: 'reference',
      group: 'content',
      to: [{ type: 'post' }],
      description: 'For a French, Spanish or Hindi post: the English post it translates. Links the versions for the language menu and hreflang.',
      options: { filter: 'coalesce(language, "en") == "en"' },
      hidden: ({ document }) => (document?.language ?? 'en') === 'en',
      validation: (rule) =>
        rule.custom((value, context) => {
          const language = (context.document?.language as string | undefined) ?? 'en';
          if (language === 'en' && value) return 'An English post is the original; remove this link.';
          return true;
        }),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      group: 'content',
      rows: 3,
      description: '120–160 characters for the meta description fallback.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cover',
      title: 'Cover image',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', type: 'string', title: 'Alt text', validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: 'body',
      type: 'array',
      group: 'content',
      of: bodyMembers,
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'faq',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'faqItem',
          fields: [
            defineField({ name: 'question', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'answer', type: 'text', validation: (rule) => rule.required() }),
            defineField({
              name: 'includeInSchema',
              type: 'boolean',
              initialValue: true,
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'category',
      type: 'reference',
      group: 'publishing',
      to: [{ type: 'category' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      type: 'reference',
      group: 'publishing',
      to: [{ type: 'author' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'live',
      type: 'boolean',
      group: 'publishing',
      description: 'Second switch. Defaults off. Publishing does not turn this on.',
      initialValue: false,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      type: 'date',
      group: 'publishing',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lastReviewed',
      type: 'date',
      group: 'publishing',
      description: 'Visible "Reviewed" date and input to dateModified.',
    }),
    defineField({
      name: 'tags',
      type: 'array',
      group: 'publishing',
      of: [defineArrayMember({ type: 'string' })],
      description: 'Tag pages stay noindex until five live posts carry the tag.',
    }),
    defineField({
      name: 'primaryCountry',
      type: 'reference',
      group: 'publishing',
      to: [{ type: 'country' }],
      description: 'Primary country for CTA and partner resolution.',
    }),
    defineField({
      name: 'ctaOverride',
      title: 'CTA override',
      type: 'reference',
      group: 'publishing',
      to: [{ type: 'cta' }],
      description: 'Overrides the category and country default CTA for this post.',
    }),
    defineField({
      name: 'partnerLinks',
      title: 'Partner links in this post',
      type: 'array',
      group: 'publishing',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'partner' }],
        }),
      ],
      description: 'Partners referenced in this post (triggers affiliate disclosure).',
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      group: 'seo',
    }),
  ],
  initialValue: {
    live: false,
  },
  preview: {
    select: { title: 'title', subtitle: 'slug.current', live: 'live', media: 'cover' },
    prepare({ title, subtitle, live, media }) {
      return {
        title,
        subtitle: live ? subtitle : `${subtitle ?? ''} · live off`,
        media,
      };
    },
  },
});
