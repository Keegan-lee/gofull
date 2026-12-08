import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, PUBLISHER } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Disclosures',
  description: `Affiliate disclosures and financial disclaimers for ${SITE_NAME}.`,
  openGraph: {
    title: `Disclosures | ${SITE_NAME}`,
    description: `Affiliate disclosures and financial disclaimers for ${SITE_NAME}.`,
    url: `${SITE_URL}/disclosures`,
  },
};

export default function DisclosuresPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        Disclosures
      </h1>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Affiliate Disclosure</h2>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          {SITE_NAME} is owned and operated by {PUBLISHER}. Some of the links on this website are
          affiliate links, meaning we may earn a commission if you click through and make a
          purchase or sign up. This comes at no additional cost to you.
        </p>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          Our editorial content is not influenced by our affiliate relationships. We only recommend
          products and services that we believe provide value to our readers.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Financial Disclaimer</h2>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          The information provided on {SITE_NAME} is for educational and informational purposes only.
          It should not be considered financial, investment, or legal advice. Cryptocurrency markets
          are highly volatile and involve substantial risk of loss.
        </p>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          Always do your own research (DYOR) before making any investment decisions. Past performance
          is not indicative of future results. Never invest more than you can afford to lose.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Partner Relationships</h2>
        <p className="mt-3 text-gray-700 dark:text-gray-300">
          We maintain affiliate partnerships with select cryptocurrency exchanges, hardware wallet
          manufacturers, and tax software providers. Each partnership is disclosed on the relevant
          article page. Partner links use <code className="rounded bg-gray-100 px-1 py-0.5 text-sm dark:bg-gray-800">/go/[partner]</code> redirect
          URLs and carry <code className="rounded bg-gray-100 px-1 py-0.5 text-sm dark:bg-gray-800">rel=&quot;sponsored nofollow noopener&quot;</code> attributes.
        </p>
      </section>
    </div>
  );
}
