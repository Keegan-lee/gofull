import type { Metadata } from 'next';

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
  /** Path on this site, e.g. "/blog". */
  path: string;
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
  const url = absoluteUrl(site, input.path);
  const ogTitle = socialTitle(site, input.title, input.absoluteTitle);
  const images = input.image
    ? [{ url: input.image.url, width: OG_IMAGE_SIZE.width, height: OG_IMAGE_SIZE.height, alt: input.image.alt }]
    : undefined;

  const openGraph: NonNullable<Metadata['openGraph']> =
    input.type === 'article'
      ? {
          type: 'article',
          siteName: site.name,
          locale: 'en_CA',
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
          locale: 'en_CA',
          title: ogTitle,
          description: input.description,
          url,
          ...(images ? { images } : {}),
        };

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: url },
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

/** Root layout metadata: metadataBase, title template, default social tags and the default card. */
export function buildRootMetadata(site: IBrandSite): Metadata {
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
      canonical: site.url,
      types: {
        'text/plain': '/llms.txt',
        'application/rss+xml': '/feed/blog',
      },
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: 'en_CA',
      title: site.name,
      description: site.description,
      url: site.url,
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
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.lastReviewed || post.publishedAt,
    section: post.category?.title,
    authors: post.author ? [post.author.name] : undefined,
  });
}
