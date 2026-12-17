import type { Metadata } from 'next';
import { sanityFetch } from '@/lib/sanity/client';
import { allPartnersQuery } from '@gofull/blog/lib/queries';
import type { IStackPartner } from '@gofull/blog/lib/partners';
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

const h2 = 'mt-14 font-display text-[1.75rem] font-bold leading-tight text-ink';
const para = 'mt-4 font-serif text-lg leading-[1.65] text-ink';

export default async function DisclosuresPage() {
  const partners = await sanityFetch<IStackPartner[]>(allPartnersQuery).catch(() => []);
  const bitcoinPartners = partners.filter((p) => p.bitcoinOnly === true);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-[70ch]">
        <h1 className="font-display text-5xl font-extrabold leading-tight text-ink">Disclosures</h1>

        <section>
          <h2 className={h2}>Affiliate links</h2>
          <p className={para}>
            {SITE_NAME} is owned and operated by {PUBLISHER.replace(/\.$/, '')}. Some links on this site are affiliate links. If you
            buy or sign up through one, we may earn a commission. It costs you nothing extra.
          </p>
          <p className={para}>
            We only recommend Bitcoin-focused products and services. Affiliate partnerships never influence what
            we write.
          </p>
        </section>

        <section>
          <h2 className={h2}>Not financial advice</h2>
          <p className={para}>
            The information on {SITE_NAME} is for education only. It is not financial, investment or legal advice.
            Bitcoin&rsquo;s price can fall fast and you can lose money. Check the details yourself before you make
            a financial decision.
          </p>
        </section>

        <section>
          <h2 className={h2}>Bitcoin only</h2>
          <p className={para}>
            {SITE_NAME} covers bitcoin only. We do not promote, review or recommend altcoins, tokens or
            multi-asset platforms. All our partner relationships are with Bitcoin-focused companies and services.
          </p>
        </section>

        {bitcoinPartners.length > 0 && (
          <section>
            <h2 className={h2}>Current partners</h2>
            <dl className="mt-6 border-t border-rule">
              {bitcoinPartners.map((partner) => (
                <div key={partner._id} className="border-b border-rule py-5">
                  <dt className="font-display text-lg font-bold text-ink">{partner.name}</dt>
                  {partner.disclosureText && (
                    <dd className="mt-1 font-serif text-lg leading-relaxed text-ink-muted">
                      {partner.disclosureText}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </div>
  );
}
