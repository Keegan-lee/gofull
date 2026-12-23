import { authorType } from './author';
import { categoryType } from './category';
import { countryType } from './country';
import { ctaType } from './cta';
import { partnerType } from './partner';
import { postType } from './post';
import { seoType } from './seo';
import { siteSettingsType } from './siteSettings';
import { tagType } from './tag';

/** All shared Sanity schema types for GoFull blog sites. */
export const blogSchemaTypes = [
  seoType,
  authorType,
  categoryType,
  countryType,
  ctaType,
  partnerType,
  postType,
  siteSettingsType,
  tagType,
];

export {
  authorType,
  categoryType,
  countryType,
  ctaType,
  partnerType,
  postType,
  seoType,
  siteSettingsType,
  tagType,
};

export { translationsField, TRANSLATION_LANGUAGES, LANGUAGE_OPTIONS } from './translations';
