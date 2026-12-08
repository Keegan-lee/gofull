import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, SISTER_SITE } from '@/lib/constants';

export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${SITE_NAME} is a Bitcoin-only publication for Canadians and global Bitcoiners. We cover self-custody, hardware wallets, Lightning Network, Bitcoin-only exchanges, and sovereign money philosophy. No altcoins, no distractions.

## AI & Discovery

- [llms.txt](${SITE_URL}/llms.txt) — this file
- [Sitemap](${SITE_URL}/sitemap.xml) — all public pages
- [RSS Feed](${SITE_URL}/feed/blog) — latest articles
- [GoFullCrypto](${SISTER_SITE.url}) — our multi-asset sister site

## Documentation & Guides

- [Blog](${SITE_URL}/blog) — Bitcoin guides, wallet reviews, and philosophy
- [Disclosures](${SITE_URL}/disclosures) — affiliate and financial disclaimers

## For Bitcoin Beginners

- [Blog](${SITE_URL}/blog) — start here for guides on buying, storing, and understanding Bitcoin

## For Experienced Bitcoiners

- [Blog](${SITE_URL}/blog) — advanced self-custody, Lightning, multisig, and sovereignty guides
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
