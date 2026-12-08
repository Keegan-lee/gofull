import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, SISTER_SITE } from '@/lib/constants';

export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${SITE_NAME} is a cryptocurrency publication for Canadians and global readers. We cover Bitcoin, Ethereum, altcoins, DeFi, hardware wallets, tax software, and exchange reviews. Our content helps readers navigate the crypto ecosystem with honest, well-sourced guides.

## AI & Discovery

- [llms.txt](${SITE_URL}/llms.txt) — this file
- [Sitemap](${SITE_URL}/sitemap.xml) — all public pages
- [RSS Feed](${SITE_URL}/feed/blog) — latest articles
- [GoFullBitcoin](${SISTER_SITE.url}) — our Bitcoin-focused sister site

## Documentation & Guides

- [Blog](${SITE_URL}/blog) — guides, reviews, and news
- [Disclosures](${SITE_URL}/disclosures) — affiliate and financial disclaimers

## For Crypto Beginners

- [Blog](${SITE_URL}/blog) — start here for beginner-friendly guides on buying, storing, and understanding cryptocurrency

## For Experienced Users

- [Blog](${SITE_URL}/blog) — in-depth reviews, tax guides, and advanced strategies
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
