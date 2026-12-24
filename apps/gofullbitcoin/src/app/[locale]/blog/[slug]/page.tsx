import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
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
  postAnyLanguageBySlugQuery,
  localeParams,
} from '@gofull/blog/lib/queries';
import { localePath, toLocale, translationSlugs, type Locale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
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
import { stageForCategory } from '@/lib/pillars';
import { guidesIn } from '@/lib/guides';
import { siteCopy } from '@/content';
import { SITE_NAME, SITE_URL, PUBLISHER } from '@/lib/constants';
import { buildPageMetadata, buildPostMetadata } from '@gofull/blog/lib/metadata';
import { brandFor } from '@/lib/brand';
import {
  resolvePartnerLogo,
  partnerSlugFromGoUrl,
  slugString,
  type IPartnerLogoSource,
} from '@gofull/blog/lib/partnerLogos';
import type { IStackPartner } from '@gofull/blog/lib/partners';
import type { IPost, ICta, ISiteSettings, ICategory, IPostTranslation } from '@gofull/blog/types';

const RESERVED_SLUGS = ['authors', 'tag', 'preview', 'page', 'go'];

interface IPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

interface IPostElsewhere {
  slug: string;
  language: string;
  translations?: IPostTranslation[];
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  const { slug, locale: raw } = await params;
  const locale = toLocale(raw);
  if (RESERVED_SLUGS.includes(slug)) return { title: UI[locale].notFoundTitle };

  const post = await sanityFetch<IPost | null>(postBySlugQuery, localeParams(locale, { slug }));
  if (post) {
    return buildPostMetadata(brandFor(locale), {
      ...post,
      slug,
      locale,
      translations: translationSlugs(post.language, slug, post.translations),
    });
  }

  const category = await sanityFetch<ICategory | null>(categoryBySlugQuery, localeParams(locale, { slug }));
  if (category) {
    // A category with no guides in this language yet lists the English ones: keep it out of search results.
    const { fallback } = await guidesIn(postsByCategory, locale, { category: slug });
    return buildPageMetadata(brandFor(locale), {
      // The SEO fields are English only; other languages use the translated title and description.
      title: (locale === 'en' && category.seo?.metaTitle) || category.title,
      description: (locale === 'en' && category.seo?.metaDescription) || category.description,
      path: '/blog/' + slug,
      locale,
      robots: fallback ? { index: false, follow: true } : undefined,
    });
  }

  return { title: UI[locale].notFoundTitle };
}

export default async function BlogSlugPage({ params }: IPageProps) {
  const { slug, locale: raw } = await params;
  const locale = toLocale(raw);
  if (RESERVED_SLUGS.includes(slug)) notFound();

  const post = await sanityFetch<IPost | null>(postBySlugQuery, localeParams(locale, { slug }));
  if (post) return <PostView post={post} slug={slug} locale={locale} />;

  const category = await sanityFetch<ICategory | null>(categoryBySlugQuery, localeParams(locale, { slug }));
  if (category) return <CategoryView category={category} slug={slug} locale={locale} />;

  // A guide that exists in another language: send readers to this language's
  // version if there is one, otherwise to the guide where it was written.
  const elsewhere = await sanityFetch<IPostElsewhere | null>(postAnyLanguageBySlugQuery, localeParams(locale, { slug })).catch(
    () => null,
  );
  if (elsewhere) {
    const slugs = translationSlugs(elsewhere.language, elsewhere.slug, elsewhere.translations);
    const target = slugs[locale] ? localePath(locale, '/blog/' + slugs[locale]) : localePath(toLocale(elsewhere.language), '/blog/' + elsewhere.slug);
    permanentRedirect(target);
  }

  notFound();
}

async function PostView({ post, slug, locale }: { post: IPost; slug: string; locale: Locale }) {
  const ui = UI[locale];
  const copy = siteCopy(locale);
  const at = (path: string) => localePath(locale, path);
  const [siteDefault, settings, partners] = await Promise.all([
    sanityFetch<ICta | null>(defaultCtaQuery, localeParams(locale)),
    sanityFetch<ISiteSettings | null>(siteSettingsQuery, localeParams(locale)).catch(() => null),
    sanityFetch<IStackPartner[]>(allPartnersQuery, localeParams(locale)).catch(() => [] as IStackPartner[]),
  ]);

  const siteSettings: ISiteSettings = settings ?? {
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteName: SITE_NAME,
    siteUrl: SITE_URL,
    publisher: PUBLISHER,
  };

  const canonicalUrl = SITE_URL + at(`/blog/${slug}`);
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
  const categoryUrl = at(`/blog/${categorySlug}`);
  const stage = stageForCategory(categorySlug, locale);
  const related = categorySlug
    ? (
        await sanityFetch<IListPost[]>(postsByCategory, localeParams(locale, { category: categorySlug })).catch(
          () => [] as IListPost[],
        )
      )
        .filter((p) => slugOf(p.slug) !== slug)
        .slice(0, 3)
    : [];
  const minutes = readingMinutes(post.body);
  const authorSlug = slugOf(post.author?.slug);
  const updated = post.lastReviewed || post.publishedAt;
  const cover = post.cover?.asset ? imageFor(post.cover, 1600) : null;

  const breadcrumbs = [
    { name: SITE_NAME, url: SITE_URL + at('/') },
    { name: locale === 'en' ? 'Blog' : ui.guides, url: SITE_URL + at('/blog') },
    ...(post.category ? [{ name: post.category.title, url: SITE_URL + categoryUrl }] : []),
    { name: post.title, url: canonicalUrl },
  ];

  const postJsonLd = buildPostJsonLd(post, siteSettings, canonicalUrl, locale);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);
  const faqJsonLd = post.faq ? buildFaqJsonLd(post.faq) : null;

  return (
    <>
      <JsonLdScript data={postJsonLd} />
      <JsonLdScript data={breadcrumbJsonLd} />
      {faqJsonLd && <JsonLdScript data={faqJsonLd} />}

      <article className="mx-auto max-w-page px-4 pt-8 pb-12 sm:px-6 lg:px-8">
        <nav aria-label={ui.breadcrumb} className="font-ui text-sm text-ink-muted">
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
                {stage ? copy.stageChip(stage.number, stage.name) : post.category.title}
              </Link>
            </p>
          )}
          <h1 className="display mt-5 text-[clamp(2.375rem,5vw,4.25rem)] font-extrabold leading-[1] text-ink">
            {post.title}
          </h1>
          <p className="mt-6 max-w-[58ch] font-serif text-[1.375rem] leading-relaxed text-ink-muted">{post.excerpt}</p>
          {reviewPartners.length > 0 && (
            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3" aria-label={ui.servicesReviewed}>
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
                {ui.by}{' '}
                <a href={at(`/blog/authors/${authorSlug}`)} className="link text-ink">
                  {post.author.name}
                </a>
                .{' '}
              </>
            )}
            {updated && (
              <>
                {post.lastReviewed ? ui.updated : ui.published} <time dateTime={updated}>{formatDate(updated, locale)}</time>.
              </>
            )}{' '}
            {ui.minRead(minutes)}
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

        <AffiliateDisclosure partnerNames={partnerNames} riskLine={copy.riskLine} className="mt-10" locale={locale} />

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-8 xl:grid-cols-[15rem_minmax(0,1fr)_18rem]">
          <div className="hidden xl:block">
            <TableOfContents
              headings={headings}
              variant="numbered"
              labels={{ onThisPage: ui.onThisPage, tableOfContents: ui.tableOfContents, backToTop: ui.backToTop }}
            />
          </div>

          <div className="min-w-0">
            <PostBody body={post.body} locale={locale} />

            {post.faq && post.faq.length > 0 && (
              <section className="mt-18 max-w-[70ch]">
                <h2 id="faq" className="display text-[2rem] font-bold leading-tight text-ink">
                  {ui.questionsPeopleAsk}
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
            locale={locale}
          />
        </div>

        {related.length > 0 && (
          <section aria-labelledby="keep-reading" className="mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="keep-reading" className="display text-4xl font-bold leading-tight text-ink">
                {ui.keepReading}
              </h2>
              <Link href={categoryUrl} className="link font-ui font-medium text-link">
                {ui.moreIn(post.category?.title ?? '')}
              </Link>
            </div>
            <PostList
              className="mt-8"
              items={related.map((p) => toPostListItem(p, (c) => imageFor(c, 1200), locale))}
              titleAs="h3"
              locale={locale}
            />
          </section>
        )}
      </article>
    </>
  );
}

async function CategoryView({ category, slug, locale }: { category: ICategory; slug: string; locale: Locale }) {
  const { posts, fallback } = await guidesIn(postsByCategory, locale, { category: slug });
  const stage = stageForCategory(slug, locale);
  const ui = UI[locale];

  return (
    <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:px-8">
      {stage && (
        <p>
          <Link href={localePath(locale, '/#path')} className="chip hover:bg-brand hover:text-on-brand">
            {siteCopy(locale).stageChip(stage.number, stage.name)}
          </Link>
        </p>
      )}
      <h1 className="display mt-5 text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">{category.title}</h1>
      {category.description && (
        <p className="mt-6 max-w-[58ch] font-serif text-xl leading-relaxed text-ink-muted">{category.description}</p>
      )}
      {fallback && <p className="mt-6 font-ui text-lg text-ink-muted">{ui.englishFallback}</p>}

      <PostList
        className="mt-12"
        items={posts.map((post) => toPostListItem(post, (c) => imageFor(c, 1200), locale))}
        lead
        locale={locale}
      />
    </div>
  );
}
