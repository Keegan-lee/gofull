import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery, localeParams } from '@gofull/blog/lib/queries';
import { LOCALE_INFO, localePath, toLocale } from '@gofull/blog/lib/i18n';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { siteCopy } from '@/content';
import type { IPost } from '@gofull/blog/types';

function xml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** RSS feed of the guides in one language. */
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const locale = toLocale((await params).locale);
  const at = (path: string) => SITE_URL + localePath(locale, path);
  const posts = await sanityFetch<IPost[]>(allLivePostsQuery, localeParams(locale)).catch(() => []);

  const items = posts
    .slice(0, 50)
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${at('/blog/' + post.slug)}</link>
      <guid isPermaLink="true">${at('/blog/' + post.slug)}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      ${post.category ? `<category>${xml(post.category.title)}</category>` : ''}
      ${post.author ? `<dc:creator>${xml(post.author.name)}</dc:creator>` : ''}
    </item>`,
    )
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${at('/blog')}</link>
    <description>${xml(siteCopy(locale).description)}</description>
    <language>${LOCALE_INFO[locale].rssLanguage}</language>
    <atom:link href="${at('/feed/blog')}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
