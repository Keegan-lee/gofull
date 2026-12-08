import { sanityFetch } from '@/lib/sanity/client';
import { allLivePostsQuery } from '@gofull/blog/lib/queries';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from '@/lib/constants';
import type { IPost } from '@gofull/blog/types';

export async function GET() {
  const posts = await sanityFetch<IPost[]>(allLivePostsQuery).catch(() => []);

  const items = posts
    .slice(0, 50)
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      ${post.category ? `<category>${post.category.title}</category>` : ''}
      ${post.author ? `<dc:creator>${post.author.name}</dc:creator>` : ''}
    </item>`,
    )
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}/blog</link>
    <description>${SITE_DESCRIPTION}</description>
    <language>en-ca</language>
    <atom:link href="${SITE_URL}/feed/blog" rel="self" type="application/rss+xml" />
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
