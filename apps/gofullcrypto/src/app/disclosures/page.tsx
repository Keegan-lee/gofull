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
const code = 'rounded-control border border-rule bg-surface px-1 py-0.5 font-mono text-[0.85em]';

export default async function DisclosuresPage() {
  const partners = await sanityFetch<IStackPartner[]>(allPartnersQuery).catch(() => []);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-[70ch]">
        <h1 className="font-display text-5xl font-bold leading-tight text-ink">Disclosures</h1>

        <section>
          <h2 className={h2}>Affiliate links</h2>
          <p className={para}>
            {SITE_NAME} is owned and operated by {PUBLISHER.replace(/\.$/, '')}. Some links on this site are
            affiliate links. If you click through and buy or sign up, we may earn a commission. It costs you
            nothing extra.
          </p>
          <p className={para}>
            Our affiliate relationships don&rsquo;t influence what we write. We only recommend products and
            services we believe are useful to our readers.
          </p>
        </section>

        <section>
          <h2 className={h2}>Not financial advice</h2>
          <p className={para}>
            The information on {SITE_NAME} is for education and information only. It is not financial, investment
            or legal advice. Crypto prices can fall fast and you can lose money.
          </p>
          <p className={para}>
            Check the details yourself before you make an investment decision. Past performance doesn&rsquo;t
            predict future results. Never invest more than you can afford to lose.
          </p>
        </section>

        <section>
          <h2 className={h2}>Partner relationships</h2>
          <p className={para}>
            We have affiliate partnerships with some cryptocurrency exchanges, hardware wallet makers and tax
            software providers. We disclose each partnership on the article where it appears. Partner links go
            through <code className={code}>/go/[partner]</code> redirect URLs and carry{' '}
            <code className={code}>rel=&quot;sponsored nofollow noopener&quot;</code> attributes.
          </p>
        </section>

        {partners.length > 0 && (
          <section>
            <h2 className={h2}>Current partners</h2>
            <dl className="mt-6 border-t border-rule">
              {partners.map((partner) => (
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
