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
const code = 'rounded-control border border-rule bg-surface px-1 py-0.5 font-mono text-[0.85em]';

/** Sets the redirect path and rel attribute in the links note as code. */
function withCode(text: string) {
  return text.split(/(\/go\/\[partner\]|rel="sponsored nofollow noopener")/).map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className={code}>
        {part}
      </code>
    ) : (
      part
    ),
  );
}

export default async function DisclosuresPage({ params }: IPageProps) {
  const locale = toLocale((await params).locale);
  const ui = UI[locale];
  const copy = siteCopy(locale).disclosures;
  const partners = await sanityFetch<IStackPartner[]>(allPartnersQuery, localeParams(locale)).catch(() => []);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-[70ch]">
        <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-bold leading-[0.98] text-ink">{ui.disclosuresTitle}</h1>

        <section>
          <h2 className={h2}>{ui.affiliateLinks}</h2>
          <p className={para}>{ui.ownedBy(SITE_NAME, PUBLISHER.replace(/\.$/, ''))}</p>
          <p className={para}>{copy.independence}</p>
        </section>

        <section>
          <h2 className={h2}>{ui.notAdvice}</h2>
          {copy.advice(SITE_NAME).map((paragraph) => (
            <p key={paragraph} className={para}>
              {paragraph}
            </p>
          ))}
        </section>

        <section>
          <h2 className={h2}>{ui.partnerRelationships}</h2>
          <p className={para}>
            {copy.partners} {withCode(copy.linksNote)}
          </p>
        </section>

        {partners.length > 0 && (
          <section>
            <h2 className={h2}>{ui.currentPartners}</h2>
            <dl className="mt-6 border-t border-rule">
              {partners.map((partner) => (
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
