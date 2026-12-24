import { groq } from 'next-sanity';

/**
 * Every query takes $locale ("en", "fr", "es" or "hi"). Posts are filtered to
 * that language; categories, CTAs, partners and authors show their
 * translation for it when one is filled in, and the English field otherwise.
 * Use localeParams(locale) to build the params.
 */
export function localeParams<T extends Record<string, unknown>>(locale: string, params?: T): T & { locale: string } {
  return { ...(params ?? ({} as T)), locale };
}

/** The translated value of a field for $locale, falling back to the English field. */
function t(path: string, fallback = path): string {
  return `coalesce(select($locale == "fr" => translations.fr.${path}, $locale == "es" => translations.es.${path}, $locale == "hi" => translations.hi.${path}), ${fallback})`;
}

/** Shared filter: only published, live posts. */
const liveFilter = `_type == "post" && !(_id in path("drafts.**")) && live == true`;
/** Live posts in $locale. Posts without a language are English. */
const localeFilter = `${liveFilter} && coalesce(language, "en") == $locale`;

const ctaFields = `_id, name, "heading": ${t('heading')}, "body": ${t('body')}, "ctaLabel": ${t('ctaLabel')}, ctaUrl,
  "secondaryLabel": ${t('secondaryLabel')}, secondaryUrl, tone, isDefault`;

const categoryRef = `_id, "title": ${t('title')}, "slug": slug.current`;

/** The same guide in every other language, as { language, slug }. */
const translationsField = `"translations": select(
  defined(translationOf) => *[${liveFilter} && (_id == ^.translationOf._ref || translationOf._ref == ^.translationOf._ref) && _id != ^._id]{ "language": coalesce(language, "en"), "slug": slug.current },
  *[${liveFilter} && translationOf._ref == ^._id]{ "language": coalesce(language, "en"), "slug": slug.current }
)`;

/** Post fields projected in list queries. */
const postListFields = `
  _id,
  _type,
  title,
  "slug": slug.current,
  "language": coalesce(language, "en"),
  excerpt,
  publishedAt,
  lastReviewed,
  tags,
  cover { asset, alt, hotspot, crop },
  "category": category->{ ${categoryRef} },
  "author": author->{ _id, name, "slug": slug.current }
`;

/** Full post fields for detail page. */
const postDetailFields = `
  _id,
  _type,
  title,
  "slug": slug.current,
  "language": coalesce(language, "en"),
  excerpt,
  body,
  publishedAt,
  lastReviewed,
  tags,
  live,
  cover { asset, alt, hotspot, crop },
  faq,
  seo,
  ${translationsField},
  "category": category->{
    _id, "title": ${t('title')}, "slug": slug.current, "description": ${t('description')},
    "sidebarCta": {
      "eyebrow": ${t('sidebarCta.eyebrow')},
      "heading": ${t('sidebarCta.heading')},
      "body": ${t('sidebarCta.body')},
      "ctaLabel": ${t('sidebarCta.ctaLabel')},
      "ctaUrl": sidebarCta.ctaUrl,
      "secondaryLabel": ${t('sidebarCta.secondaryLabel')},
      "secondaryUrl": sidebarCta.secondaryUrl,
      "tone": sidebarCta.tone
    },
    "defaultCta": defaultCta->{ ${ctaFields} }
  },
  "author": author->{
    _id, name, "slug": slug.current, "role": ${t('role')}, "bio": ${t('bio')},
    credentials, avatar, links, isAi
  },
  "primaryCountry": primaryCountry->{
    _id, name, code,
    "defaultCta": defaultCta->{ ${ctaFields} }
  },
  "ctaOverride": ctaOverride->{ ${ctaFields} },
  "partnerLinks": partnerLinks[]->{
    _id, name, "slug": slug.current, kind, affiliateUrl,
    bitcoinOnly, "disclosureText": ${t('disclosureText')}, logo
  }
`;

export const allLivePostsQuery = groq`*[${localeFilter}] | order(publishedAt desc) { ${postListFields} }`;

/** English guides, for lists in another language that has none of its own yet. */
export const englishLivePostsQuery = groq`*[${liveFilter} && coalesce(language, "en") == "en"] | order(publishedAt desc) { ${postListFields} }`;

export const postBySlugQuery = groq`*[${localeFilter} && slug.current == $slug][0] { ${postDetailFields} }`;

/**
 * A post in any language by slug, with its translations. Used to send a
 * reader who switched language on a post to that post's version in their
 * language, or back to the original.
 */
export const postAnyLanguageBySlugQuery = groq`*[${liveFilter} && slug.current == $slug][0] {
  "slug": slug.current, "language": coalesce(language, "en"), ${translationsField}
}`;

export const postsByCategory = groq`*[${localeFilter} && category->slug.current == $category] | order(publishedAt desc) { ${postListFields} }`;

export const postsByTag = groq`*[${localeFilter} && $tag in tags] | order(publishedAt desc) { ${postListFields} }`;

export const postsByAuthor = groq`*[${localeFilter} && author->slug.current == $author] | order(publishedAt desc) { ${postListFields} }`;

export const allCategoriesQuery = groq`*[_type == "category" && !(_id in path("drafts.**"))] | order(order asc) {
  _id, "title": ${t('title')}, "slug": slug.current, "description": ${t('description')}, kind, order, railHidden, seo
}`;

export const categoryBySlugQuery = groq`*[_type == "category" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
  _id, "title": ${t('title')}, "slug": slug.current, "description": ${t('description')}, kind, order, sidebarCta, seo,
  "defaultCta": defaultCta->{ ${ctaFields} }
}`;

export const allAuthorsQuery = groq`*[_type == "author" && !(_id in path("drafts.**"))] | order(name asc) {
  _id, name, "slug": slug.current, "role": ${t('role')}, "bio": ${t('bio')}, avatar, links, isAi
}`;

export const authorBySlugQuery = groq`*[_type == "author" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
  _id, name, "slug": slug.current, "role": ${t('role')}, "bio": ${t('bio')}, credentials, avatar, links, isAi
}`;

export const siteSettingsQuery = groq`*[_type == "siteSettings" && !(_id in path("drafts.**"))][0] {
  _id, siteName, siteUrl, description, publisher, logo, sameAs, relatedLink,
  "defaultCountry": defaultCountry->{ _id, name, code }
}`;

export const defaultCtaQuery = groq`*[_type == "cta" && !(_id in path("drafts.**")) && isDefault == true][0] { ${ctaFields} }`;

export const partnerBySlugQuery = groq`*[_type == "partner" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
  _id, name, "slug": slug.current, kind, affiliateUrl, bitcoinOnly, globalAvailable, "disclosureText": ${t('disclosureText')},
  "countries": countries[]->{ _id, name, code },
  "countryOverrides": countryOverrides[]{
    enabled, affiliateUrl, note, "countryCode": country->code, "countryName": country->name
  }
}`;

/** Tag counts for determining noindex threshold. */
export const tagCountsQuery = groq`{
  "tags": *[${localeFilter}].tags[]
  | order(@ asc)
}`;

/** For sitemap: every live post in every language, with dates and its translations. */
export const sitemapPostsQuery = groq`*[${liveFilter}] | order(publishedAt desc) {
  "slug": slug.current,
  "language": coalesce(language, "en"),
  publishedAt,
  lastReviewed,
  _updatedAt,
  "categorySlug": category->slug.current,
  ${translationsField}
}`;

const countsByLanguage = (ref: string) => `{
    "en": count(*[${liveFilter} && coalesce(language, "en") == "en" && ${ref} == ^._id]),
    "fr": count(*[${liveFilter} && language == "fr" && ${ref} == ^._id]),
    "es": count(*[${liveFilter} && language == "es" && ${ref} == ^._id]),
    "hi": count(*[${liveFilter} && language == "hi" && ${ref} == ^._id])
  }`;

/** For sitemap and llms.txt: categories with live post counts, overall and per language. */
export const sitemapCategoriesQuery = groq`*[_type == "category" && !(_id in path("drafts.**"))] {
  "slug": slug.current,
  description,
  "postCount": count(*[${liveFilter} && coalesce(language, "en") == "en" && category._ref == ^._id]),
  "postCounts": ${countsByLanguage('category._ref')}
}`;

/** For sitemap: authors with live post counts, overall and per language. */
export const sitemapAuthorsQuery = groq`*[_type == "author" && !(_id in path("drafts.**"))] {
  "slug": slug.current,
  "postCount": count(*[${liveFilter} && coalesce(language, "en") == "en" && author._ref == ^._id]),
  "postCounts": ${countsByLanguage('author._ref')}
}`;

export const allPartnersQuery = groq`*[_type == "partner" && !(_id in path("drafts.**"))] | order(name asc) {
  _id, name, "slug": slug.current, kind, affiliateUrl, bitcoinOnly, globalAvailable, "disclosureText": ${t('disclosureText')},
  "countries": countries[]->{ _id, name, code },
  "countryOverrides": countryOverrides[]{
    enabled, affiliateUrl, note, "countryCode": country->code, "countryName": country->name
  },
  logo
}`;

/** Live posts in $locale with their body as plain text, for the "Guides that use this term" list on glossary pages. */
export const postsWithTextQuery = groq`*[${localeFilter}] | order(publishedAt desc) { ${postListFields}, "text": pt::text(body) }`;
