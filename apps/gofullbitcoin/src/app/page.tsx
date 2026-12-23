import Link from 'next/link';
import { cookies, headers } from 'next/headers';
import { sanityFetch } from '@/lib/sanity/client';
import {
  allCategoriesQuery,
  allLivePostsQuery,
  allPartnersQuery,
  siteSettingsQuery,
} from '@gofull/blog/lib/queries';
import type { CSSProperties } from 'react';
import { FullMarkHero, JsonLdScript, PartnerStack, PostList } from '@gofull/blog/components';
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
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL, PUBLISHER } from '@/lib/constants';
import type { ISiteSettings } from '@gofull/blog/types';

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

      <section className={`${container} grid items-center gap-x-8 gap-y-8 pt-10 pb-20 sm:pt-20 lg:grid-cols-12 lg:pb-28`}>
        <div className="lg:col-span-7">
          <h1 className="hero-enter display max-w-[15ch] text-[clamp(2.75rem,6.2vw,5.75rem)] font-extrabold leading-[0.95] text-ink">
            What would your life look like if you went all in on bitcoin?
          </h1>
          <p
            className="hero-enter mt-8 max-w-[54ch] font-serif text-xl leading-relaxed text-ink-muted"
            style={{ '--i': 1 } as CSSProperties}
          >
            {SITE_DESCRIPTION}
          </p>
          <div className="hero-enter mt-10 flex flex-wrap items-center gap-4" style={{ '--i': 2 } as CSSProperties}>
            <a href="#path" className="btn">
              Start the path
            </a>
            <Link href="/blog" className="btn-ghost text-ink">
              Read the guides
            </Link>
          </div>
          <p className="hero-enter mt-6 font-ui text-[15px] text-ink-muted" style={{ '--i': 3 } as CSSProperties}>
            {RISK_LINE}
          </p>
        </div>

        <figure className="order-first w-full max-w-[8.5rem] sm:max-w-[12rem] lg:order-none lg:col-span-5 lg:mx-auto lg:max-w-none">
          <FullMarkHero variant="level" bitcoin className="w-full text-ink" />
          <figcaption className="mt-6 hidden text-center font-ui text-[15px] text-ink-muted lg:block">
            Five stages, from first buy to fully in.{' '}
            <a href="#path" className="link text-link">
              See the path
            </a>
          </figcaption>
        </figure>
      </section>

      <section id="path" aria-labelledby="path-heading" className="on-night py-24 sm:py-32">
        <div className={container}>
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <h2
              id="path-heading"
              className="reveal display text-[clamp(2.25rem,4.4vw,4rem)] font-extrabold leading-[1] lg:col-span-7"
            >
              The path from first buy to fully in
            </h2>
            <p className="reveal max-w-[46ch] font-serif text-lg leading-relaxed text-on-night-muted lg:col-span-4 lg:col-start-9 lg:pt-3">
              Five stages, in order, and you can stop at any of them. Each stage lists the guides that cover it.
            </p>
          </div>

          <div className="fill-track mt-16 sm:mt-20">
            <span
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-[1.625rem] w-0.5 bg-night-rule lg:top-[1.625rem] lg:right-0 lg:left-0 lg:bottom-auto lg:h-0.5 lg:w-auto"
            />
            <span
              aria-hidden="true"
              data-fill="y"
              className="absolute top-0 bottom-0 left-[1.625rem] w-0.5 bg-brand lg:hidden"
            />
            <span
              aria-hidden="true"
              data-fill="x"
              className="absolute top-[1.625rem] right-0 left-0 hidden h-0.5 bg-brand lg:block"
            />
            <ol className="relative grid gap-12 lg:grid-cols-5 lg:gap-6">
              {PATH_STAGES.map((stage) => {
                const guides = postsFor(posts, categories, stage.categorySlugs, 3);
                return (
                  <li
                    key={stage.key}
                    id={`stage-${stage.key}`}
                    className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-5 lg:block"
                  >
                    <span aria-hidden="true" className="node relative z-10">
                      {stage.number}
                    </span>
                    <div className="reveal lg:mt-7">
                      <h3 className="display text-2xl font-bold leading-tight">
                        <span className="sr-only">Stage {stage.number}: </span>
                        {stage.name}
                        <span className="mt-1 block font-ui text-base font-medium tracking-normal text-brand-on-night">
                          {stage.focus}
                        </span>
                      </h3>
                      <p className="mt-3 font-serif text-base leading-relaxed text-on-night-muted">{stage.description}</p>
                      {stage.key === 'hold-your-keys' && (
                        <p className="mt-3 font-ui text-sm text-on-night">{CUSTODY_RISK_LINE}</p>
                      )}
                      {guides.length > 0 && (
                        <ul className="mt-5 flex flex-col gap-2.5 border-t border-night-rule pt-4 font-ui text-[15px]">
                          {guides.map((post) => (
                            <li key={post._id}>
                              <Link href={`/blog/${slugOf(post.slug)}`} className="link text-on-night">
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
          </div>
        </div>
      </section>

      <section id="stack" aria-labelledby="stack-heading" className={`${container} py-24 sm:py-32`}>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2
            id="stack-heading"
            className="reveal display text-[clamp(2.25rem,4.4vw,4rem)] font-extrabold leading-[1] text-ink lg:col-span-7"
          >
            The stack you&rsquo;d use to go all in
          </h2>
          <p className="reveal max-w-[46ch] font-serif text-lg leading-relaxed text-ink-muted lg:col-span-4 lg:col-start-9 lg:pt-3">
            Bitcoin-only services for each stage of the path. Each one lists where it is set up. We earn a commission if
            you sign up through these links. It costs you nothing extra.
          </p>
        </div>
        {stackPartners.length > 0 ? (
          <PartnerStack
            className="mt-14"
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
          <p className="mt-14 rounded-panel border border-dashed border-rule px-6 py-10 font-ui text-ink-muted">
            No services are listed for your country yet.
          </p>
        )}
      </section>

      {choosing.length > 0 && (
        <section aria-labelledby="choosing-heading" className={`${container} py-16`}>
          <h2 id="choosing-heading" className="reveal display text-4xl font-bold leading-tight text-ink">
            Choosing what you&rsquo;ll use
          </h2>
          <PostList className="mt-10" items={choosing.map(toItem)} titleAs="h3" />
        </section>
      )}

      <section aria-labelledby="latest-heading" className={`${container} py-16`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="latest-heading" className="reveal display text-4xl font-bold leading-tight text-ink">
            Latest guides
          </h2>
          {latest.length > 0 && (
            <Link href="/blog" className="link font-ui font-medium text-link">
              See all guides
            </Link>
          )}
        </div>
        <PostList className="mt-10" items={latest.map(toItem)} titleAs="h3" lead />
      </section>
    </>
  );
}
