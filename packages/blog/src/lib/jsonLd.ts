import type { IPost, ISiteSettings, ICategory, IAuthor } from '../types';
import { DEFAULT_LOCALE, LOCALE_INFO, localePath, type Locale } from './i18n';

interface IOrganizationLd {
  '@type': 'Organization';
  name: string;
  url: string;
  logo?: string;
  sameAs?: string[];
}

/** Stable absolute URL of the site's brand logo lockup (public/brand/logo.png). */
export function brandLogoUrl(siteUrl: string): string {
  return siteUrl.replace(/\/$/, '') + '/brand/logo.png';
}

function buildOrganization(settings: ISiteSettings): IOrganizationLd {
  return {
    '@type': 'Organization',
    name: settings.publisher || settings.siteName,
    url: settings.siteUrl,
    logo: brandLogoUrl(settings.siteUrl),
    ...(settings.sameAs?.length ? { sameAs: settings.sameAs } : {}),
  };
}

/**
 * Builds BlogPosting JSON-LD for a post page.
 */
export function buildPostJsonLd(post: IPost, settings: ISiteSettings, canonicalUrl: string, locale: Locale = DEFAULT_LOCALE) {
  const org = buildOrganization(settings);
  const datePublished = post.publishedAt;
  const dateModified = post.lastReviewed || post.publishedAt;

  const result: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished,
    dateModified,
    author: post.author
      ? { '@type': 'Person', name: post.author.name, url: `${settings.siteUrl}/blog/authors/${post.author.slug.current}` }
      : org,
    publisher: org,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
    ...(post.category ? { articleSection: post.category.title } : {}),
    inLanguage: LOCALE_INFO[locale].htmlLang,
  };

  return result;
}

/**
 * Builds BreadcrumbList JSON-LD.
 */
export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Builds FAQPage JSON-LD from post FAQ items.
 */
export function buildFaqJsonLd(
  faq: Array<{ question: string; answer: string; includeInSchema?: boolean }>,
) {
  const items = faq.filter((f) => f.includeInSchema !== false);
  if (items.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/**
 * Builds Organization JSON-LD with sameAs and relatedLink.
 */
export function buildOrganizationJsonLd(settings: ISiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.publisher || settings.siteName,
    url: settings.siteUrl,
    logo: brandLogoUrl(settings.siteUrl),
    ...(settings.sameAs?.length ? { sameAs: settings.sameAs } : {}),
  };
}

/**
 * Builds WebSite JSON-LD with llms.txt link.
 */
export function buildWebSiteJsonLd(settings: ISiteSettings, locale: Locale = DEFAULT_LOCALE) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: settings.siteName,
    url: settings.siteUrl,
    inLanguage: LOCALE_INFO[locale].htmlLang,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${settings.siteUrl}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Builds CollectionPage JSON-LD for a category hub.
 */
export function buildCategoryJsonLd(category: ICategory, settings: ISiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.title,
    description: category.description,
    url: `${settings.siteUrl}/blog/${category.slug.current}`,
  };
}

/**
 * Builds ProfilePage + Person JSON-LD for an author page.
 */
export function buildAuthorJsonLd(author: IAuthor, settings: ISiteSettings, locale: Locale = DEFAULT_LOCALE) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: author.name,
      description: author.bio,
      url: settings.siteUrl.replace(/\/$/, '') + localePath(locale, `/blog/authors/${author.slug.current}`),
    },
  };
}

interface IDefinedTermInput {
  slug: string;
  term: string;
  short: string;
}

/** DefinedTermSet JSON-LD for the /glossary index. */
export function buildGlossaryJsonLd(input: {
  name: string;
  siteUrl: string;
  description: string;
  terms: IDefinedTermInput[];
  locale?: Locale;
}) {
  const locale = input.locale ?? DEFAULT_LOCALE;
  const setUrl = input.siteUrl.replace(/\/$/, '') + localePath(locale, '/glossary');
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': setUrl,
    name: input.name,
    description: input.description,
    url: setUrl,
    inLanguage: LOCALE_INFO[locale].htmlLang,
    hasDefinedTerm: input.terms.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.term,
      description: t.short,
      url: setUrl + '/' + t.slug,
    })),
  };
}

/** DefinedTerm JSON-LD for one /glossary/<slug> page. */
export function buildDefinedTermJsonLd(input: { siteUrl: string; setName: string; term: IDefinedTermInput; locale?: Locale }) {
  const locale = input.locale ?? DEFAULT_LOCALE;
  const setUrl = input.siteUrl.replace(/\/$/, '') + localePath(locale, '/glossary');
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': setUrl + '/' + input.term.slug,
    inLanguage: LOCALE_INFO[locale].htmlLang,
    name: input.term.term,
    description: input.term.short,
    url: setUrl + '/' + input.term.slug,
    inDefinedTermSet: { '@type': 'DefinedTermSet', '@id': setUrl, name: input.setName },
  };
}
