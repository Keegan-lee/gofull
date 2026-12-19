import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies, headers } from 'next/headers';
import { sanityFetch } from '@/lib/sanity/client';
import {
  allCategoriesQuery,
  allLivePostsQuery,
  allPartnersQuery,
  siteSettingsQuery,
} from '@gofull/blog/lib/queries';
import { JsonLdScript, PartnerStack, PostList, CryptoAssetList } from '@gofull/blog/components';
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from '@gofull/blog/lib/jsonLd';
import { resolveCountryCode } from '@gofull/blog/lib/resolveCountry';
import { filterStackPartners, type IStackPartner } from '@gofull/blog/lib/partners';
import { postsFor, type IPillarCategory } from '@gofull/blog/lib/pillars';
import { toPostListItem, type IListPost } from '@gofull/blog/lib/postList';
import { slugOf } from '@gofull/blog/lib/slug';
import { imageFor, logoFor } from '@/lib/sanity/image';
import { resolvePartnerLogo } from '@gofull/blog/lib/partnerLogos';
import {
  COMPARISONS_CATEGORY_SLUGS,
  CUSTODY_RISK_LINE,
  LIFE_AREAS,
  RISK_LINE,
  STACK_GROUPS,
  START_STEPS,
} from '@/lib/pillars';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL, PUBLISHER, SISTER_SITE } from '@/lib/constants';
import type { ISiteSettings } from '@gofull/blog/types';

export const metadata: Metadata = {
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

const container = 'mx-auto max-w-page px-4 sm:px-6 lg:px-8';

export default async function HomePage() {
  const [posts, categories, partners, settings, cookieStore, headerStore] = await Promise.all([
    sanityFetch<IListPost[]>(allLivePostsQuery).catch(() => []),
    sanityFetch<IPillarCategory[]>(allCategoriesQuery).catch(() => []),
    sanityFetch<IStackPartner[]>(allPartnersQuery).catch(() => []),
    sanityFetch<ISiteSettings | null>(siteSettingsQuery).catch(() => null),
    cookies(),
    headers(),
  ]);

  const siteSettings: ISiteSettings = settings ?? {
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteName: SITE_NAME,
    siteUrl: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: PUBLISHER,
    sameAs: [SISTER_SITE.url],
    relatedLink: [SISTER_SITE.url],
  };

  const countryCode = resolveCountryCode({ cookies: cookieStore, headers: headerStore });
  const stackPartners = filterStackPartners(partners, { countryCode });

  const comparisons = postsFor(posts, categories, COMPARISONS_CATEGORY_SLUGS, 4);
  const latest = posts.slice(0, 6);
  const toItem = (post: IListPost) => toPostListItem(post, (cover) => imageFor(cover, 1200));

  return (
    <>
      <JsonLdScript data={buildOrganizationJsonLd(siteSettings)} />
      <JsonLdScript data={buildWebSiteJsonLd(siteSettings)} />

      <section className={`${container} hero-enter pt-16 pb-18 sm:pt-24`}>
        <h1 className="max-w-[17ch] font-display text-[clamp(2.75rem,6vw,5.5rem)] font-bold leading-[0.98] text-ink">
          What would your life look like if you went all in on crypto?
        </h1>
        <p className="mt-8 max-w-[58ch] font-serif text-xl leading-relaxed text-ink-muted">{SITE_DESCRIPTION}</p>
        <CryptoAssetList symbols={['BTC', 'ETH', 'SOL', 'USDC']} className="mt-8" />
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#stack" className="btn">
            See the stack
          </a>
          <p className="max-w-[38ch] font-ui text-[15px] text-ink-muted">{RISK_LINE}</p>
        </div>
      </section>

      <section id="areas" aria-labelledby="areas-heading" className={`${container} scroll-mt-24 py-18`}>
        <h2 id="areas-heading" className="max-w-[22ch] font-display text-4xl font-bold leading-tight text-ink">
          Your crypto life, by what you&rsquo;re doing
        </h2>

        <div className="mt-12 grid border-t border-ink md:grid-cols-2">
          {LIFE_AREAS.map((area, index) => {
            const guides = postsFor(posts, categories, area.categorySlugs, 3);
            const rightColumn = index % 2 === 1;
            return (
              <section
                key={area.key}
                aria-labelledby={`area-${area.key}`}
                className={[
                  'border-b border-rule py-8',
                  rightColumn ? 'md:border-l md:pl-10' : 'md:pr-10',
                ].join(' ')}
              >
                <h3 id={`area-${area.key}`} className="font-display text-2xl font-bold leading-tight text-ink">
                  {area.name}
                </h3>
                <p className="mt-3 max-w-[52ch] font-serif text-lg leading-relaxed text-ink">{area.description}</p>
                {area.key === 'hold-and-secure' && (
                  <p className="mt-2 font-ui text-sm text-ink-muted">{CUSTODY_RISK_LINE}</p>
                )}
                {guides.length > 0 && (
                  <ul className="mt-5 flex flex-col gap-2 font-ui text-[15px]">
                    {guides.map((post) => (
                      <li key={post._id}>
                        <Link href={`/blog/${slugOf(post.slug)}`} className="link text-link">
                          {post.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </section>

      <section id="stack" aria-labelledby="stack-heading" className={`${container} scroll-mt-24 py-18 sm:py-28`}>
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
          <h2 id="stack-heading" className="font-display text-4xl font-bold leading-tight text-ink lg:col-span-6">
            The stack you&rsquo;d use to go all in
          </h2>
          <p className="max-w-[52ch] font-serif text-lg leading-relaxed text-ink-muted lg:col-span-5 lg:col-start-8 lg:pt-2">
            An exchange to buy, a hardware wallet to hold and tax software to report. Each service lists where
            it is set up. We earn a commission if you sign up through these links. It costs you nothing extra.
          </p>
        </div>
        {stackPartners.length > 0 ? (
          <PartnerStack
            className="mt-12"
            partners={partners}
            groups={STACK_GROUPS}
            countryCode={countryCode}
            logoSrc={(partner) => resolvePartnerLogo(partner, logoFor)}
          />
        ) : (
          <p className="mt-12 border-t border-ink pt-6 font-ui text-ink-muted">
            No services are listed for your country yet.
          </p>
        )}
      </section>

      <section id="start" aria-labelledby="start-heading" className={`${container} scroll-mt-24 py-18`}>
        <h2 id="start-heading" className="font-display text-4xl font-bold leading-tight text-ink">
          Where to start
        </h2>
        <ol className="mt-10 flex flex-col">
          {START_STEPS.map((step, index) => {
            const [guide] = postsFor(posts, categories, step.categorySlugs, 1);
            return (
              <li
                key={step.key}
                className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-t border-rule py-6 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-x-8"
              >
                <span aria-hidden="true" className="tabular font-display text-4xl font-bold leading-none text-brand">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight text-ink">{step.name}</h3>
                  <p className="mt-2 max-w-[48ch] font-serif text-lg leading-relaxed text-ink">{step.description}</p>
                </div>
                {guide && (
                  <p className="col-start-2 mt-3 font-ui text-[15px] md:col-start-3 md:mt-1">
                    <Link href={`/blog/${slugOf(guide.slug)}`} className="link text-link">
                      {guide.title}
                    </Link>
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {comparisons.length > 0 && (
        <section aria-labelledby="comparisons-heading" className={`${container} py-18`}>
          <h2 id="comparisons-heading" className="font-display text-3xl font-bold leading-tight text-ink">
            Choosing between services
          </h2>
          <PostList className="mt-8" items={comparisons.map(toItem)} titleAs="h3" />
        </section>
      )}

      <section aria-labelledby="latest-heading" className={`${container} py-18`}>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="latest-heading" className="font-display text-3xl font-bold leading-tight text-ink">
            Latest guides
          </h2>
          {latest.length > 0 && (
            <Link href="/blog" className="link font-ui text-link">
              See all guides
            </Link>
          )}
        </div>
        <PostList className="mt-8" items={latest.map(toItem)} titleAs="h3" />
      </section>

      <section className={`${container} pt-12`}>
        <p className="border-t border-rule pt-6 font-ui text-lg text-ink-muted">
          Bitcoin only?{' '}
          <a href={SISTER_SITE.url} rel="noopener" className="link font-medium text-link">
            {SISTER_SITE.name}
          </a>
          .
        </p>
      </section>
    </>
  );
}
