import { TranslateIcon } from '@sanity/icons';
import { defineField, type FieldDefinition } from 'sanity';

/** Languages an editor translates CMS copy into. English is the document's own fields. */
export const TRANSLATION_LANGUAGES = [
  { id: 'fr', title: 'French (Canada)' },
  { id: 'es', title: 'Spanish' },
  { id: 'hi', title: 'Hindi' },
] as const;

export const LANGUAGE_OPTIONS = [
  { title: 'English', value: 'en' },
  ...TRANSLATION_LANGUAGES.map((l) => ({ title: l.title, value: l.id })),
];

/**
 * A "Translations" field holding the given text fields once per language.
 * The site shows a translated value when it is filled in and the English
 * field otherwise. Build `fields` with a function so each language gets its
 * own field objects.
 */
export function translationsField(fields: () => FieldDefinition[], options: { group?: string } = {}) {
  return defineField({
    name: 'translations',
    title: 'Translations',
    type: 'object',
    icon: TranslateIcon,
    group: options.group,
    description: 'French, Spanish and Hindi versions. Leave a field empty to show the English text.',
    options: { collapsible: true, collapsed: true },
    fields: TRANSLATION_LANGUAGES.map((language) =>
      defineField({
        name: language.id,
        title: language.title,
        type: 'object',
        options: { collapsible: true, collapsed: true },
        fields: fields(),
      }),
    ),
  });
}
