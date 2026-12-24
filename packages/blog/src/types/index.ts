import type { PortableTextBlock } from '@portabletext/types';

/** Heading extracted from PortableText for the table of contents. */
export interface IHeading {
  id: string;
  text: string;
  level: 1 | 2 | 3 | 4;
}

/** SEO object on every public document. */
export interface ISeo {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  ogImage?: ISanityImage;
}

export interface ISanityImage {
  _type: 'image';
  asset: { _ref: string; _type: 'reference' };
  alt?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

/** Sidebar CTA resolved from Sanity. */
export interface ISidebarCta {
  eyebrow?: string;
  heading: string;
  body?: string;
  ctaLabel: string;
  ctaUrl: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  tone?: 'green' | 'blue' | 'orange' | 'purple';
}

/** CTA document from Sanity. */
export interface ICta {
  _id: string;
  _type: 'cta';
  name: string;
  slug: { current: string };
  heading: string;
  body?: string;
  ctaLabel: string;
  ctaUrl: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  tone?: string;
  isDefault?: boolean;
}

/** Partner document from Sanity. */
export interface IPartner {
  _id: string;
  _type: 'partner';
  name: string;
  slug: { current: string };
  kind: string;
  affiliateUrl?: string;
  bitcoinOnly?: boolean;
  disclosureText?: string;
  countries?: Array<{ _ref: string }>;
  logo?: ISanityImage;
}

/** Country document from Sanity. */
export interface ICountry {
  _id: string;
  _type: 'country';
  name: string;
  code: string;
  defaultCta?: { _ref: string };
  partners?: Array<{ _ref: string }>;
}

/** Category from Sanity. */
export interface ICategory {
  _id: string;
  _type: 'category';
  title: string;
  slug: { current: string };
  description?: string;
  kind?: string;
  order?: number;
  railHidden?: boolean;
  defaultCta?: { _ref: string } | ICta | null;
  sidebarCta?: ISidebarCta;
  seo?: ISeo;
}

/** Author from Sanity. */
export interface IAuthor {
  _id: string;
  _type: 'author';
  name: string;
  slug: { current: string };
  role?: string;
  bio?: string;
  credentials?: string[];
  isAi?: boolean;
  avatar?: ISanityImage;
  links?: { site?: string; twitter?: string; linkedin?: string };
}

/** Tag from Sanity (simple string array on posts). */
export interface ITag {
  tag: string;
  count: number;
}

/** Post from Sanity. */
export interface IPost {
  _id: string;
  _type: 'post';
  title: string;
  slug: { current: string };
  excerpt: string;
  body: PortableTextBlock[];
  category?: ICategory;
  author?: IAuthor;
  live: boolean;
  publishedAt: string;
  lastReviewed?: string;
  tags?: string[];
  cover?: ISanityImage;
  seo?: ISeo;
  primaryCountry?: ICountry;
  ctaOverride?: ICta;
  faq?: Array<{ question: string; answer: string; includeInSchema?: boolean }>;
  partnerLinks?: IPartner[];
  /** Language of the post. Posts without one are English. */
  language?: string;
  /** The same guide in other languages. */
  translations?: IPostTranslation[];
}

export interface IPostTranslation {
  language: string;
  slug: string;
}

export interface ISiteSettings {
  _id: string;
  _type: 'siteSettings';
  siteName: string;
  siteUrl: string;
  description?: string;
  publisher?: string;
  logo?: ISanityImage;
  sameAs?: string[];
  relatedLink?: string[];
  defaultCountry?: { _ref: string };
}
