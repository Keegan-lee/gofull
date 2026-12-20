import { renderOgImage } from '@gofull/blog/og';
import { sanityFetch } from '@/lib/sanity/client';
import {
  postBySlugQuery,
  categoryBySlugQuery,
  postsByCategory,
  authorBySlugQuery,
  postsByTag,
} from '@gofull/blog/lib/queries';
import { OG_THEME, loadOgFonts } from '@/lib/brand';
import type { IPost, ICategory, IAuthor } from '@gofull/blog/types';

const RESERVED_SLUGS = ['authors', 'tag', 'preview', 'page', 'go'];

async function card(content: Parameters<typeof renderOgImage>[1]) {
  return renderOgImage(OG_THEME, content, await loadOgFonts());
}

function guides(count: number) {
  return count === 1 ? '1 guide' : count + ' guides';
}

/** Social card for /blog/[slug]: the post, or the category hub at the same path. */
export async function blogSlugCard(slug: string) {
  if (!RESERVED_SLUGS.includes(slug)) {
    const post = await sanityFetch<IPost | null>(postBySlugQuery, { slug }).catch(() => null);
    if (post) {
      return card({
        title: post.seo?.metaTitle || post.title,
        subtitle: post.seo?.metaDescription || post.excerpt,
        label: post.category?.title,
        meta: post.author?.name ? 'By ' + post.author.name : undefined,
      });
    }
    const category = await sanityFetch<ICategory | null>(categoryBySlugQuery, { slug }).catch(() => null);
    if (category) {
      const posts = await sanityFetch<unknown[]>(postsByCategory, { category: slug }).catch(() => []);
      return card({
        title: category.seo?.metaTitle || category.title,
        subtitle: category.seo?.metaDescription || category.description,
        label: guides(posts.length),
      });
    }
  }
  return card({ title: OG_THEME.siteName });
}

export async function authorCard(slug: string) {
  const author = await sanityFetch<IAuthor | null>(authorBySlugQuery, { slug }).catch(() => null);
  if (!author) return card({ title: OG_THEME.siteName });
  return card({ title: author.name, subtitle: author.bio, label: 'Author' });
}

export async function tagCard(slug: string) {
  const tag = decodeURIComponent(slug);
  const posts = await sanityFetch<unknown[]>(postsByTag, { tag }).catch(() => []);
  return card({ title: 'Guides tagged \u201c' + tag + '\u201d', label: guides(posts.length) });
}
