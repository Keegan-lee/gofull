import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@gofull/blog'],
  // Bundle the social-card fonts with every OG/Twitter image route.
  outputFileTracingIncludes: {
    '/**/*image*': ['./src/og/fonts/**'],
    '/og/default.png': ['./src/og/fonts/**'],
  },
  experimental: {
    // Keep agent-driven upgrade reminders on the security policy after the 16.5.1 bump.
    agentUpgrade: 'security',
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  async headers() {
    return [
      {
        source: '/llms.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=3600, s-maxage=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
