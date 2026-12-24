import { renderOgImage } from '@gofull/blog/og';
import { sanityFetch } from '@/lib/sanity/client';
import {
  postBySlugQuery,
  categoryBySlugQuery,
  postsByCategory,
  authorBySlugQuery,
  postsByTag,
  localeParams,
} from '@gofull/blog/lib/queries';
import { UI } from '@gofull/blog/lib/ui';
import { OG_THEME, loadOgFonts } from '@/lib/brand';
import { defaultCard } from './default-card';
import { ogParams, type IOgProps } from './params';
import type { IPost, ICategory, IAuthor } from '@gofull/blog/types';

const RESERVED_SLUGS = ['authors', 'tag', 'preview', 'page', 'go'];

async function card(content: Parameters<typeof renderOgImage>[1]) {
  return renderOgImage(OG_THEME, content, await loadOgFonts());
}

/**
 * Social card for /blog/[slug]: the post, or the category hub at the same path.
 * Hindi pages, whose titles the card renderer cannot draw, get the default card.
 */
export async function blogSlugCard(props: IOgProps) {
  const { locale, card: cardLocale, slug } = await ogParams(props);
  if (cardLocale !== locale) return defaultCard(cardLocale);
  const ui = UI[locale];
  if (!RESERVED_SLUGS.includes(slug)) {
    const post = await sanityFetch<IPost | null>(postBySlugQuery, localeParams(locale, { slug })).catch(() => null);
    if (post) {
      return card({
        title: post.seo?.metaTitle || post.title,
        subtitle: post.seo?.metaDescription || post.excerpt,
        label: post.category?.title,
        meta: post.author?.name ? ui.by + ' ' + post.author.name : undefined,
      });
    }
    const category = await sanityFetch<ICategory | null>(categoryBySlugQuery, localeParams(locale, { slug })).catch(() => null);
    if (category) {
      const posts = await sanityFetch<unknown[]>(postsByCategory, localeParams(locale, { category: slug })).catch(() => []);
      return card({
        title: category.seo?.metaTitle || category.title,
        subtitle: category.seo?.metaDescription || category.description,
        label: ui.guideCount(posts.length),
      });
    }
  }
  return card({ title: OG_THEME.siteName });
}

export async function authorCard(props: IOgProps) {
  const { card: cardLocale, slug } = await ogParams(props);
  const author = await sanityFetch<IAuthor | null>(authorBySlugQuery, localeParams(cardLocale, { slug })).catch(() => null);
  if (!author) return card({ title: OG_THEME.siteName });
  return card({ title: author.name, subtitle: author.bio, label: UI[cardLocale].author });
}

export async function tagCard(props: IOgProps) {
  const { locale, card: cardLocale, slug } = await ogParams(props);
  const tag = decodeURIComponent(slug);
  if (cardLocale !== locale) return defaultCard(cardLocale);
  const posts = await sanityFetch<unknown[]>(postsByTag, localeParams(locale, { tag })).catch(() => []);
  return card({ title: UI[locale].guidesTagged(tag), label: UI[locale].guideCount(posts.length) });
}
