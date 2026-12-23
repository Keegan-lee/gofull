import { groq } from 'next-sanity';

/** Shared filter: only published, live posts. */
const liveFilter = `_type == "post" && !(_id in path("drafts.**")) && live == true`;

/** Post fields projected in list queries. */
const postListFields = `
  _id,
  _type,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  lastReviewed,
  tags,
  cover { asset, alt, hotspot, crop },
  "category": category->{ _id, title, "slug": slug.current },
  "author": author->{ _id, name, "slug": slug.current }
`;

/** Full post fields for detail page. */
const postDetailFields = `
  _id,
  _type,
  title,
  "slug": slug.current,
  excerpt,
  body,
  publishedAt,
  lastReviewed,
  tags,
  live,
  cover { asset, alt, hotspot, crop },
  faq,
  seo,
  "category": category->{
    _id, title, "slug": slug.current, description,
    sidebarCta,
    "defaultCta": defaultCta->{
      _id, name, heading, body, ctaLabel, ctaUrl,
      secondaryLabel, secondaryUrl, tone, isDefault
    }
  },
  "author": author->{
    _id, name, "slug": slug.current, role, bio,
    credentials, avatar, links, isAi
  },
  "primaryCountry": primaryCountry->{
    _id, name, code,
    "defaultCta": defaultCta->{
      _id, name, heading, body, ctaLabel, ctaUrl,
      secondaryLabel, secondaryUrl, tone, isDefault
    }
  },
  "ctaOverride": ctaOverride->{
    _id, name, heading, body, ctaLabel, ctaUrl,
    secondaryLabel, secondaryUrl, tone, isDefault
  },
  "partnerLinks": partnerLinks[]->{
    _id, name, "slug": slug.current, kind, affiliateUrl,
    bitcoinOnly, disclosureText, logo
  }
`;

export const allLivePostsQuery = groq`*[${liveFilter}] | order(publishedAt desc) { ${postListFields} }`;

export const postBySlugQuery = groq`*[${liveFilter} && slug.current == $slug][0] { ${postDetailFields} }`;

export const postsByCategory = groq`*[${liveFilter} && category->slug.current == $category] | order(publishedAt desc) { ${postListFields} }`;

export const postsByTag = groq`*[${liveFilter} && $tag in tags] | order(publishedAt desc) { ${postListFields} }`;

export const postsByAuthor = groq`*[${liveFilter} && author->slug.current == $author] | order(publishedAt desc) { ${postListFields} }`;

export const allCategoriesQuery = groq`*[_type == "category" && !(_id in path("drafts.**"))] | order(order asc) {
  _id, title, "slug": slug.current, description, kind, order, railHidden, seo
}`;

export const categoryBySlugQuery = groq`*[_type == "category" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
  _id, title, "slug": slug.current, description, kind, order, sidebarCta, seo,
  "defaultCta": defaultCta->{ _id, name, heading, body, ctaLabel, ctaUrl, secondaryLabel, secondaryUrl, tone, isDefault }
}`;

export const allAuthorsQuery = groq`*[_type == "author" && !(_id in path("drafts.**"))] | order(name asc) {
  _id, name, "slug": slug.current, role, bio, avatar, links, isAi
}`;

export const authorBySlugQuery = groq`*[_type == "author" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
  _id, name, "slug": slug.current, role, bio, credentials, avatar, links, isAi
}`;

export const siteSettingsQuery = groq`*[_type == "siteSettings" && !(_id in path("drafts.**"))][0] {
  _id, siteName, siteUrl, description, publisher, logo, sameAs, relatedLink,
  "defaultCountry": defaultCountry->{ _id, name, code }
}`;

export const defaultCtaQuery = groq`*[_type == "cta" && !(_id in path("drafts.**")) && isDefault == true][0] {
  _id, name, heading, body, ctaLabel, ctaUrl, secondaryLabel, secondaryUrl, tone, isDefault
}`;

export const partnerBySlugQuery = groq`*[_type == "partner" && !(_id in path("drafts.**")) && slug.current == $slug][0] {
  _id, name, "slug": slug.current, kind, affiliateUrl, bitcoinOnly, globalAvailable, disclosureText,
  "countries": countries[]->{ _id, name, code },
  "countryOverrides": countryOverrides[]{
    enabled, affiliateUrl, note, "countryCode": country->code, "countryName": country->name
  }
}`;

/** Tag counts for determining noindex threshold. */
export const tagCountsQuery = groq`{
  "tags": *[${liveFilter}].tags[]
  | order(@ asc)
}`;

/** For sitemap: all live post slugs with dates. */
export const sitemapPostsQuery = groq`*[${liveFilter}] | order(publishedAt desc) {
  "slug": slug.current,
  publishedAt,
  lastReviewed,
  _updatedAt,
  "categorySlug": category->slug.current
}`;

/** For sitemap: categories with live post counts. */
export const sitemapCategoriesQuery = groq`*[_type == "category" && !(_id in path("drafts.**"))] {
  "slug": slug.current,
  description,
  "postCount": count(*[${liveFilter} && category._ref == ^._id])
}`;

/** For sitemap: authors with live post counts. */
export const sitemapAuthorsQuery = groq`*[_type == "author" && !(_id in path("drafts.**"))] {
  "slug": slug.current,
  "postCount": count(*[${liveFilter} && author._ref == ^._id])
}`;

export const allPartnersQuery = groq`*[_type == "partner" && !(_id in path("drafts.**"))] | order(name asc) {
  _id, name, "slug": slug.current, kind, affiliateUrl, bitcoinOnly, globalAvailable, disclosureText,
  "countries": countries[]->{ _id, name, code },
  "countryOverrides": countryOverrides[]{
    enabled, affiliateUrl, note, "countryCode": country->code, "countryName": country->name
  },
  logo
}`;

/** Live posts with their body as plain text, for the "Guides that use this term" list on glossary pages. */
export const postsWithTextQuery = groq`*[${liveFilter}] | order(publishedAt desc) { ${postListFields}, "text": pt::text(body) }`;
