import type { Metadata } from 'next';
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, languageAlternates, localePath, type Locale } from './i18n';

/** The brand facts every metadata builder needs. Each app defines one in src/lib/brand.ts. */
export interface IBrandSite {
  name: string;
  url: string;
  description: string;
  publisher: string;
}

export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
/** Stable URL of the default social card (apps/<site>/src/og/default-card.tsx). */
export const DEFAULT_OG_IMAGE_PATH = '/og/default.png';
export const BRAND_LOGO_PATH = '/brand/logo.png';
export const BRAND_ICON_PATH = '/brand/icon-512.png';

interface IPageMetadataInput {
  title: string;
  description?: string;
  /** Path on this site without a language prefix, e.g. "/blog". */
  path: string;
  /** Language of the page. Defaults to English. */
  locale?: Locale;
  /**
   * The page in each language, as unprefixed paths, when it is not simply
   * `path` in every language (blog posts have their own slug per language and
   * may exist in only some). Defaults to `path` in every locale.
   */
  languages?: Partial<Record<Locale, string>>;
  /** Use the title as-is instead of the "%s | Site" template. */
  absoluteTitle?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  authors?: string[];
  robots?: Metadata['robots'];
  /**
   * Social image. Omit it to let the route's opengraph-image / twitter-image
   * files supply the image (Next.js only attaches those when metadata does not
   * set openGraph itself).
   */
  image?: { url: string; alt: string };
}

export function absoluteUrl(site: IBrandSite, path: string): string {
  const base = site.url.replace(/\/$/, '');
  return path === '/' ? base : base + (path.startsWith('/') ? path : '/' + path);
}

function socialTitle(site: IBrandSite, title: string, absolute?: boolean) {
  return absolute || title === site.name ? title : title + ' | ' + site.name;
}

/**
 * Page metadata with canonical URL, Open Graph and Twitter tags.
 * Pass an explicit image only on routes that export their own openGraph object;
 * otherwise add opengraph-image.tsx and twitter-image.tsx next to the page.
 */
export function buildPageMetadata(site: IBrandSite, input: IPageMetadataInput): Metadata {
  const locale = input.locale ?? DEFAULT_LOCALE;
  const ogLocale = LOCALE_INFO[locale].ogLocale;
  const url = absoluteUrl(site, localePath(locale, input.path));
  const languages = input.languages ? alternatesFromPaths(site, input.languages) : languageAlternates(site.url, input.path);
  const ogTitle = socialTitle(site, input.title, input.absoluteTitle);
  const images = input.image
    ? [{ url: input.image.url, width: OG_IMAGE_SIZE.width, height: OG_IMAGE_SIZE.height, alt: input.image.alt }]
    : undefined;

  const openGraph: NonNullable<Metadata['openGraph']> =
    input.type === 'article'
      ? {
          type: 'article',
          siteName: site.name,
          locale: ogLocale,
          title: ogTitle,
          description: input.description,
          url,
          ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
          ...(input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
          ...(input.section ? { section: input.section } : {}),
          ...(input.authors ? { authors: input.authors } : {}),
          ...(images ? { images } : {}),
        }
      : {
          type: 'website',
          siteName: site.name,
          locale: ogLocale,
          title: ogTitle,
          description: input.description,
          url,
          ...(images ? { images } : {}),
        };

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: url, languages },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: input.description,
      ...(images ? { images: images.map((i) => ({ url: i.url, alt: i.alt, width: i.width, height: i.height })) } : {}),
    },
    ...(input.robots ? { robots: input.robots } : {}),
  };
}

/** hreflang map from per-locale unprefixed paths, with x-default on the English page when there is one. */
export function alternatesFromPaths(site: IBrandSite, paths: Partial<Record<Locale, string>>): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    const path = paths[locale];
    if (path) languages[LOCALE_INFO[locale].hreflang] = absoluteUrl(site, localePath(locale, path));
  }
  if (paths[DEFAULT_LOCALE]) languages['x-default'] = absoluteUrl(site, paths[DEFAULT_LOCALE] as string);
  return languages;
}

/** The llms.txt and RSS feed paths for a locale. */
export function discoveryPaths(locale: Locale = DEFAULT_LOCALE) {
  return { llms: localePath(locale, '/llms.txt'), rss: localePath(locale, '/feed/blog') };
}

/** Root layout metadata: metadataBase, title template, default social tags and the default card. */
export function buildRootMetadata(site: IBrandSite, locale: Locale = DEFAULT_LOCALE): Metadata {
  const home = absoluteUrl(site, localePath(locale, '/'));
  const discovery = discoveryPaths(locale);
  const image = {
    url: DEFAULT_OG_IMAGE_PATH,
    width: OG_IMAGE_SIZE.width,
    height: OG_IMAGE_SIZE.height,
    alt: site.name + ': ' + site.description,
  };
  return {
    metadataBase: new URL(site.url),
    title: { default: site.name, template: '%s | ' + site.name },
    description: site.description,
    applicationName: site.name,
    alternates: {
      canonical: home,
      languages: languageAlternates(site.url, '/'),
      types: {
        'text/plain': discovery.llms,
        'application/rss+xml': discovery.rss,
      },
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: LOCALE_INFO[locale].ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_INFO[l].ogLocale),
      title: site.name,
      description: site.description,
      url: home,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: site.name,
      description: site.description,
      images: [{ url: image.url, alt: image.alt, width: image.width, height: image.height }],
    },
    robots: { index: true, follow: true },
  };
}

interface IPostMetadataInput {
  slug: string;
  locale?: Locale;
  /** The post's slug in each language it exists in. */
  translations?: Partial<Record<Locale, string>>;
  title: string;
  excerpt?: string;
  seo?: { metaTitle?: string; metaDescription?: string };
  publishedAt?: string;
  lastReviewed?: string;
  category?: { title: string } | null;
  author?: { name: string } | null;
}

/** Article metadata for /blog/[slug] posts. The image comes from the route's opengraph-image file. */
export function buildPostMetadata(site: IBrandSite, post: IPostMetadataInput): Metadata {
  return buildPageMetadata(site, {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    path: '/blog/' + post.slug,
    locale: post.locale,
    languages: Object.fromEntries(
      Object.entries(post.translations ?? { [post.locale ?? DEFAULT_LOCALE]: post.slug }).map(([l, slug]) => [l, '/blog/' + slug]),
    ),
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.lastReviewed || post.publishedAt,
    section: post.category?.title,
    authors: post.author ? [post.author.name] : undefined,
  });
}
