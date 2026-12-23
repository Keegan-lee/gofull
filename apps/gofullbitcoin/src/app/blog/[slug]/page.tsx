import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import {
  postBySlugQuery,
  defaultCtaQuery,
  siteSettingsQuery,
  categoryBySlugQuery,
  allPartnersQuery,
  postsByCategory,
} from '@gofull/blog/lib/queries';
import { extractHeadings } from '@gofull/blog/lib/extractHeadings';
import { resolveCta, resolveSidebarCta } from '@gofull/blog/lib/resolveCta';
import { buildPostJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from '@gofull/blog/lib/jsonLd';
import {
  TableOfContents,
  PostSidebar,
  BlogCTA,
  AffiliateDisclosure,
  JsonLdScript,
  PostList,
  PartnerLogo,
} from '@gofull/blog/components';
import { formatDate } from '@gofull/blog/lib/formatDate';
import { readingMinutes } from '@gofull/blog/lib/readingTime';
import { slugOf } from '@gofull/blog/lib/slug';
import { toPostListItem, type IListPost } from '@gofull/blog/lib/postList';
import { PostBody } from '@/components/Blog/PostBody';
import { imageFor, logoFor } from '@/lib/sanity/image';
import { RISK_LINE, stageForCategory } from '@/lib/pillars';
import { SITE_NAME, SITE_URL, PUBLISHER } from '@/lib/constants';
import { buildPageMetadata, buildPostMetadata } from '@gofull/blog/lib/metadata';
import { BRAND } from '@/lib/brand';
import {
  resolvePartnerLogo,
  partnerSlugFromGoUrl,
  slugString,
  type IPartnerLogoSource,
} from '@gofull/blog/lib/partnerLogos';
import type { IStackPartner } from '@gofull/blog/lib/partners';
import type { IPost, ICta, ISiteSettings, ICategory } from '@gofull/blog/types';

const RESERVED_SLUGS = ['authors', 'tag', 'preview', 'page', 'go'];

interface IPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (RESERVED_SLUGS.includes(slug)) return { title: 'Not found' };

  const post = await sanityFetch<IPost | null>(postBySlugQuery, { slug });
  if (post) return buildPostMetadata(BRAND, { ...post, slug });

  const category = await sanityFetch<ICategory | null>(categoryBySlugQuery, { slug });
  if (category) {
    return buildPageMetadata(BRAND, {
      title: category.seo?.metaTitle || category.title,
      description: category.seo?.metaDescription || category.description,
      path: '/blog/' + slug,
    });
  }

  return { title: 'Not found' };
}

export default async function BlogSlugPage({ params }: IPageProps) {
  const { slug } = await params;
  if (RESERVED_SLUGS.includes(slug)) notFound();

  const post = await sanityFetch<IPost | null>(postBySlugQuery, { slug });
  if (post) return <PostView post={post} slug={slug} />;

  const category = await sanityFetch<ICategory | null>(categoryBySlugQuery, { slug });
  if (category) return <CategoryView category={category} slug={slug} />;

  notFound();
}

async function PostView({ post, slug }: { post: IPost; slug: string }) {
  const [siteDefault, settings, partners] = await Promise.all([
    sanityFetch<ICta | null>(defaultCtaQuery),
    sanityFetch<ISiteSettings | null>(siteSettingsQuery).catch(() => null),
    sanityFetch<IStackPartner[]>(allPartnersQuery).catch(() => [] as IStackPartner[]),
  ]);

  const siteSettings: ISiteSettings = settings ?? {
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteName: SITE_NAME,
    siteUrl: SITE_URL,
    publisher: PUBLISHER,
  };

  const canonicalUrl = `${SITE_URL}/blog/${slug}`;
  const headings = extractHeadings(post.body);
  const resolvedCta = resolveCta(
    post.ctaOverride,
    post.category?.defaultCta as ICta | undefined,
    post.primaryCountry?.defaultCta as ICta | undefined,
    siteDefault,
  );
  const sidebarCta = resolveSidebarCta(post.category?.sidebarCta, resolvedCta);
  const partnerNames = (post.partnerLinks ?? []).map((p) => p.name);
  const partnerBySlug = new Map(partners.map((p) => [p.slug, p]));
  const logoOf = (partner: IPartnerLogoSource | null | undefined) => resolvePartnerLogo(partner, logoFor);
  const reviewPartners = (post.partnerLinks ?? [])
    .map((p) => {
      const slug = slugString(p.slug as string | { current?: string });
      const full = slug ? partnerBySlug.get(slug) : undefined;
      return { name: p.name, src: logoOf(full ?? { slug, logo: p.logo }) };
    })
    .filter((p): p is { name: string; src: string } => Boolean(p.src));
  const ctaPartnerLogo = (url: string | null | undefined) => {
    const slug = partnerSlugFromGoUrl(url);
    const partner = slug ? partnerBySlug.get(slug) : undefined;
    const src = partner ? logoOf(partner) : null;
    return partner && src ? { src, name: partner.name } : null;
  };

  const categorySlug = slugOf(post.category?.slug);
  const categoryUrl = `/blog/${categorySlug}`;
  const related = categorySlug
    ? (await sanityFetch<IListPost[]>(postsByCategory, { category: categorySlug }).catch(() => [] as IListPost[]))
        .filter((p) => slugOf(p.slug) !== slug)
        .slice(0, 3)
    : [];
  const minutes = readingMinutes(post.body);
  const stage = stageForCategory(categorySlug);
  const authorSlug = slugOf(post.author?.slug);
  const updated = post.lastReviewed || post.publishedAt;
  const cover = post.cover?.asset ? imageFor(post.cover, 1600) : null;

  const breadcrumbs = [
    { name: SITE_NAME, url: SITE_URL },
    { name: 'Blog', url: `${SITE_URL}/blog` },
    ...(post.category ? [{ name: post.category.title, url: `${SITE_URL}/blog/${categorySlug}` }] : []),
    { name: post.title, url: canonicalUrl },
  ];

  const postJsonLd = buildPostJsonLd(post, siteSettings, canonicalUrl);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);
  const faqJsonLd = post.faq ? buildFaqJsonLd(post.faq) : null;

  return (
    <>
      <JsonLdScript data={postJsonLd} />
      <JsonLdScript data={breadcrumbJsonLd} />
      {faqJsonLd && <JsonLdScript data={faqJsonLd} />}

      <article className="mx-auto max-w-page px-4 pt-8 pb-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="font-ui text-sm text-ink-muted">
          <ol className="flex flex-wrap gap-x-2 gap-y-1">
            {breadcrumbs.map((item, i) => (
              <li key={item.url} className="flex gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < breadcrumbs.length - 1 ? (
                  <a href={item.url} className="link-quiet">
                    {item.name}
                  </a>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {item.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <header className="mt-10 max-w-[52rem] sm:mt-14">
          {post.category && (
            <p>
              <Link href={categoryUrl} className="chip hover:bg-brand hover:text-on-brand">
                {stage ? `Stage ${stage.number} of the path: ${stage.name}` : post.category.title}
              </Link>
            </p>
          )}
          <h1 className="display mt-5 text-[clamp(2.375rem,5vw,4.25rem)] font-extrabold leading-[1] text-ink">
            {post.title}
          </h1>
          <p className="mt-6 max-w-[58ch] font-serif text-[1.375rem] leading-relaxed text-ink-muted">{post.excerpt}</p>
          {reviewPartners.length > 0 && (
            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Services reviewed">
              {reviewPartners.map((partner) => (
                <li key={partner.name} className="flex items-center gap-2.5 font-ui text-[15px] font-medium text-ink">
                  <PartnerLogo src={partner.src} name={partner.name} size={36} />
                  <span>{partner.name}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-5 font-ui text-[15px] text-ink-muted">
            {post.author && (
              <>
                By{' '}
                <a href={`/blog/authors/${authorSlug}`} className="link text-ink">
                  {post.author.name}
                </a>
                .{' '}
              </>
            )}
            {updated && (
              <>
                {post.lastReviewed ? 'Updated' : 'Published'} <time dateTime={updated}>{formatDate(updated)}</time>.
              </>
            )}{' '}
            {minutes} min read.
          </p>
        </header>

        {cover && (
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            priority
            sizes="(min-width: 1248px) 78rem, 92vw"
            className="mt-12 h-auto w-full rounded-image"
          />
        )}

        <AffiliateDisclosure partnerNames={partnerNames} riskLine={RISK_LINE} className="mt-10" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-8 xl:grid-cols-[15rem_minmax(0,1fr)_18rem]">
          <div className="hidden xl:block">
            <TableOfContents headings={headings} variant="numbered" />
          </div>

          <div className="min-w-0">
            <PostBody body={post.body} />

            {post.faq && post.faq.length > 0 && (
              <section className="mt-18 max-w-[70ch]">
                <h2 id="faq" className="display text-[2rem] font-bold leading-tight text-ink">
                  Questions people ask
                </h2>
                <dl className="mt-6 border-t border-rule">
                  {post.faq.map((item, i) => (
                    <div key={i} className="border-b border-rule py-5">
                      <dt className="display text-xl font-bold text-ink">{item.question}</dt>
                      <dd className="mt-2 font-serif text-lg leading-relaxed text-ink">{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <BlogCTA cta={resolvedCta} partnerLogo={ctaPartnerLogo(resolvedCta?.ctaUrl)} />
          </div>

          <PostSidebar
            cta={sidebarCta}
            slug={slug}
            title={post.title}
            siteUrl={SITE_URL}
            partnerLogo={ctaPartnerLogo(sidebarCta?.ctaUrl)}
          />
        </div>

        {related.length > 0 && (
          <section aria-labelledby="keep-reading" className="mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="keep-reading" className="display text-4xl font-bold leading-tight text-ink">
                Keep reading
              </h2>
              <Link href={categoryUrl} className="link font-ui font-medium text-link">
                More in {post.category?.title}
              </Link>
            </div>
            <PostList
              className="mt-8"
              items={related.map((p) => toPostListItem(p, (c) => imageFor(c, 1200)))}
              titleAs="h3"
            />
          </section>
        )}
      </article>
    </>
  );
}

async function CategoryView({ category, slug }: { category: ICategory; slug: string }) {
  const posts = await sanityFetch<IListPost[]>(postsByCategory, { category: slug }).catch(() => []);
  const stage = stageForCategory(slug);

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      {stage && (
        <p>
          <Link href="/#path" className="chip hover:bg-brand hover:text-on-brand">
            Stage {stage.number} of the path: {stage.name}
          </Link>
        </p>
      )}
      <h1 className="display mt-5 text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">{category.title}</h1>
      {category.description && (
        <p className="mt-6 max-w-[58ch] font-serif text-xl leading-relaxed text-ink-muted">{category.description}</p>
      )}

      <PostList
        className="mt-12"
        items={posts.map((post) => toPostListItem(post, (c) => imageFor(c, 1200)))}
        lead
      />
    </div>
  );
}
