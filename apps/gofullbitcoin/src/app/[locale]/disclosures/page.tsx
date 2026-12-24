import type { Metadata } from 'next';
import { sanityFetch } from '@/lib/sanity/client';
import { allPartnersQuery, localeParams } from '@gofull/blog/lib/queries';
import type { IStackPartner } from '@gofull/blog/lib/partners';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { toLocale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { brandFor } from '@/lib/brand';
import { SITE_NAME, PUBLISHER } from '@/lib/constants';
import { siteCopy } from '@/content';

interface IPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  return buildPageMetadata(brandFor(locale), {
    title: UI[locale].disclosuresTitle,
    description: UI[locale].disclosuresDescription(SITE_NAME),
    path: '/disclosures',
    locale,
  });
}

const h2 = 'mt-14 display text-[1.75rem] font-bold leading-tight text-ink';
const para = 'mt-4 font-serif text-lg leading-[1.65] text-ink';

export default async function DisclosuresPage({ params }: IPageProps) {
  const locale = toLocale((await params).locale);
  const ui = UI[locale];
  const copy = siteCopy(locale).disclosures;
  const partners = await sanityFetch<IStackPartner[]>(allPartnersQuery, localeParams(locale)).catch(() => []);
  const bitcoinPartners = partners.filter((p) => p.bitcoinOnly === true);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-[70ch]">
        <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">{ui.disclosuresTitle}</h1>

        <section>
          <h2 className={h2}>{ui.affiliateLinks}</h2>
          <p className={para}>{copy.affiliate(SITE_NAME, PUBLISHER.replace(/\.$/, ''))}</p>
          <p className={para}>{copy.independence}</p>
        </section>

        <section>
          <h2 className={h2}>{ui.notAdvice}</h2>
          <p className={para}>{copy.advice(SITE_NAME)}</p>
        </section>

        <section>
          <h2 className={h2}>{copy.bitcoinOnlyHeading}</h2>
          <p className={para}>{copy.bitcoinOnly(SITE_NAME)}</p>
        </section>

        {bitcoinPartners.length > 0 && (
          <section>
            <h2 className={h2}>{ui.currentPartners}</h2>
            <dl className="mt-6 border-t border-rule">
              {bitcoinPartners.map((partner) => (
                <div key={partner._id} className="border-b border-rule py-5">
                  <dt className="display text-lg font-bold text-ink">{partner.name}</dt>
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
