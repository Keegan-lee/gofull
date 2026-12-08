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
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-100">
        Disclosures
      </h1>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-gray-100">Affiliate Disclosure</h2>
        <p className="mt-3 text-gray-300">
          {SITE_NAME} is owned and operated by {PUBLISHER}. Some links on this website are
          affiliate links. If you purchase through these links, we may earn a commission at no
          extra cost to you.
        </p>
        <p className="mt-3 text-gray-300">
          We only recommend Bitcoin-focused products and services that align with our values of
          financial sovereignty. Our editorial opinions are never influenced by affiliate partnerships.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-gray-100">Financial Disclaimer</h2>
        <p className="mt-3 text-gray-300">
          The information on {SITE_NAME} is for educational purposes only. It is not financial,
          investment, or legal advice. Bitcoin is volatile and involves risk of loss. Always do
          your own research before making any financial decisions.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-gray-100">Bitcoin-Only Commitment</h2>
        <p className="mt-3 text-gray-300">
          {SITE_NAME} is strictly a Bitcoin publication. We do not promote, review, or recommend
          altcoins, tokens, or multi-asset platforms. All partner relationships are with
          Bitcoin-focused companies and services.
        </p>
      </section>
    </div>
  );
}
