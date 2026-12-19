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
import { JsonLdScript, PartnerStack, PostList } from '@gofull/blog/components';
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
  PATH_STAGES,
  RISK_LINE,
  STACK_GROUPS,
  WALLETS_CATEGORY_SLUGS,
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
  const stackPartners = filterStackPartners(partners, { countryCode, bitcoinOnly: true });

  const choosing = postsFor(posts, categories, [...COMPARISONS_CATEGORY_SLUGS, ...WALLETS_CATEGORY_SLUGS], 4);
  const latest = posts.slice(0, 6);
  const toItem = (post: IListPost) => toPostListItem(post, (cover) => imageFor(cover, 1200));

  return (
    <>
      <JsonLdScript data={buildOrganizationJsonLd(siteSettings)} />
      <JsonLdScript data={buildWebSiteJsonLd(siteSettings)} />

      <section className={`${container} hero-enter pt-16 pb-18 sm:pt-24`}>
        <h1 className="max-w-[17ch] font-display text-[clamp(2.75rem,6vw,5.5rem)] font-extrabold leading-[0.98] text-ink">
          What would your life look like if you went all in on bitcoin?
        </h1>
        <p className="mt-8 max-w-[58ch] font-serif text-xl leading-relaxed text-ink-muted">{SITE_DESCRIPTION}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href="#path" className="btn">
            Start the path
          </a>
          <p className="max-w-[38ch] font-ui text-[15px] text-ink-muted">{RISK_LINE}</p>
        </div>
      </section>

      <section id="path" aria-labelledby="path-heading" className={`${container} scroll-mt-24 py-18`}>
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
          <h2 id="path-heading" className="font-display text-4xl font-bold leading-tight text-ink lg:col-span-6">
            The path from first buy to fully in
          </h2>
          <p className="max-w-[52ch] font-serif text-lg leading-relaxed text-ink-muted lg:col-span-5 lg:col-start-8 lg:pt-2">
            Five stages, in order, and you can stop at any of them. Each stage lists the guides that cover it.
          </p>
        </div>

        <ol className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-6">
          {PATH_STAGES.map((stage) => {
            const guides = postsFor(posts, categories, stage.categorySlugs, 3);
            return (
              <li
                key={stage.key}
                className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-4 border-t-4 border-brand pt-5 lg:block"
              >
                <span aria-hidden="true" className="tabular font-display text-5xl font-extrabold leading-none text-ink">
                  {stage.number}
                </span>
                <div className="lg:mt-6">
                  <h3 className="font-display text-xl font-bold leading-tight text-ink">
                    {stage.name}
                    <span className="mt-1 block font-ui text-base font-medium text-ink-muted">{stage.focus}</span>
                  </h3>
                  <p className="mt-3 font-serif text-base leading-relaxed text-ink">{stage.description}</p>
                  {stage.key === 'hold-your-keys' && (
                    <p className="mt-2 font-ui text-sm text-ink-muted">{CUSTODY_RISK_LINE}</p>
                  )}
                  {guides.length > 0 && (
                    <ul className="mt-4 flex flex-col gap-2 font-ui text-[15px]">
                      {guides.map((post) => (
                        <li key={post._id}>
                          <Link href={`/blog/${slugOf(post.slug)}`} className="link text-link">
                            {post.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section id="stack" aria-labelledby="stack-heading" className={`${container} scroll-mt-24 py-18 sm:py-28`}>
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
          <h2 id="stack-heading" className="font-display text-4xl font-bold leading-tight text-ink lg:col-span-6">
            The stack you&rsquo;d use to go all in
          </h2>
          <p className="max-w-[52ch] font-serif text-lg leading-relaxed text-ink-muted lg:col-span-5 lg:col-start-8 lg:pt-2">
            Bitcoin-only services for each stage of the path. Each one lists where it is set up. We earn a commission if
            you sign up through these links. It costs you nothing extra.
          </p>
        </div>
        {stackPartners.length > 0 ? (
          <PartnerStack
            className="mt-12"
            partners={partners}
            groups={STACK_GROUPS}
            countryCode={countryCode}
            bitcoinOnly
            logoSrc={(partner) => resolvePartnerLogo(partner, logoFor)}
            linkLabel={(partner) =>
              partner.kind === 'exchange' ? `Buy with ${partner.name}` : `Sign up with ${partner.name}`
            }
          />
        ) : (
          <p className="mt-12 border-t border-ink pt-6 font-ui text-ink-muted">
            No services are listed for your country yet.
          </p>
        )}
      </section>

      {choosing.length > 0 && (
        <section aria-labelledby="choosing-heading" className={`${container} py-18`}>
          <h2 id="choosing-heading" className="font-display text-3xl font-bold leading-tight text-ink">
            Choosing what you&rsquo;ll use
          </h2>
          <PostList className="mt-8" items={choosing.map(toItem)} titleAs="h3" />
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
          Into more than bitcoin?{' '}
          <a href={SISTER_SITE.url} rel="noopener" className="link font-medium text-link">
            {SISTER_SITE.name}
          </a>{' '}
          covers the wider crypto life.
        </p>
      </section>
    </>
  );
}
