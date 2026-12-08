import { SITE_URL } from '@/lib/constants';

/**
 * robots.txt allowing AI crawlers per the SPEC.
 */
export function GET() {
  const body = `# GoFullCrypto robots.txt
# AI index: ${SITE_URL}/llms.txt
# Sitemap: ${SITE_URL}/sitemap.xml

# Retrieval crawlers — explicitly allowed
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: cohere-ai
Allow: /

User-agent: YouBot
Allow: /

User-agent: Bytespider
Allow: /

# Default
User-agent: *
Allow: /
Disallow: /studio
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
