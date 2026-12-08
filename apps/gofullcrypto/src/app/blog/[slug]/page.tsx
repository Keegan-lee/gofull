import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/client';
import {
  postBySlugQuery,
  defaultCtaQuery,
  siteSettingsQuery,
  categoryBySlugQuery,
  postsByCategory,
} from '@gofull/blog/lib/queries';
import { extractHeadings } from '@gofull/blog/lib/extractHeadings';
import { resolveCta, resolveSidebarCta } from '@gofull/blog/lib/resolveCta';
import { buildPostJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from '@gofull/blog/lib/jsonLd';
import { TableOfContents, PostSidebar, BlogCTA, AffiliateDisclosure, JsonLdScript } from '@gofull/blog/components';
import { PostBody } from '@/components/Blog/PostBody';
import { SITE_NAME, SITE_URL, PUBLISHER } from '@/lib/constants';
import type { IPost, ICta, ISiteSettings, ICategory } from '@gofull/blog/types';

const RESERVED_SLUGS = ['authors', 'tag', 'preview', 'page', 'go'];

interface IPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (RESERVED_SLUGS.includes(slug)) return { title: 'Not Found' };

  const post = await sanityFetch<IPost | null>(postBySlugQuery, { slug });
  if (post) {
    const title = post.seo?.metaTitle || post.title;
    const description = post.seo?.metaDescription || post.excerpt;
    return {
      title,
      description,
      openGraph: {
        title,
        description,
        url: `${SITE_URL}/blog/${slug}`,
        type: 'article',
        publishedTime: post.publishedAt,
        modifiedTime: post.lastReviewed || post.publishedAt,
        section: post.category?.title,
      },
      twitter: { title, description },
    };
  }

  const category = await sanityFetch<ICategory | null>(categoryBySlugQuery, { slug });
  if (category) {
    return {
      title: category.seo?.metaTitle || category.title,
      description: category.seo?.metaDescription || category.description,
      openGraph: {
        title: `${category.title} | ${SITE_NAME}`,
        description: category.description,
        url: `${SITE_URL}/blog/${slug}`,
      },
    };
  }

  return { title: 'Not Found' };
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
  const [siteDefault, settings] = await Promise.all([
    sanityFetch<ICta | null>(defaultCtaQuery),
    sanityFetch<ISiteSettings | null>(siteSettingsQuery).catch(() => null),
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

  const breadcrumbs = [
    { name: SITE_NAME, url: SITE_URL },
    { name: 'Blog', url: `${SITE_URL}/blog` },
    ...(post.category ? [{ name: post.category.title, url: `${SITE_URL}/blog/${post.category.slug.current}` }] : []),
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

      <article className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-4 text-sm text-gray-500">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-1">
            {breadcrumbs.map((item, i) => (
              <span key={item.url}>
                {i > 0 && <span className="mx-1">/</span>}
                {i < breadcrumbs.length - 1 ? (
                  <a href={item.url} className="hover:text-emerald-600">{item.name}</a>
                ) : (
                  <span className="text-gray-900 dark:text-gray-100">{item.name}</span>
                )}
              </span>
            ))}
          </nav>
        </div>

        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{post.excerpt}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            {post.author && (
              <a href={`/blog/authors/${post.author.slug.current}`} className="font-medium hover:text-emerald-600">
                {post.author.name}
              </a>
            )}
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            {post.lastReviewed && <span>Reviewed {post.lastReviewed}</span>}
          </div>
        </header>

        <AffiliateDisclosure partnerNames={partnerNames} className="mb-8" />

        <div className="flex flex-col gap-10 lg:flex-row">
          <div className="hidden lg:block lg:w-56 lg:shrink-0">
            <TableOfContents headings={headings} accentColor="text-emerald-600" />
          </div>

          <div className="min-w-0 flex-1">
            <PostBody body={post.body} />

            {post.faq && post.faq.length > 0 && (
              <section className="mt-12">
                <h2 id="faq" className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Frequently Asked Questions
                </h2>
                <dl className="mt-6 space-y-6">
                  {post.faq.map((item, i) => (
                    <div key={i}>
                      <dt className="text-base font-semibold text-gray-900 dark:text-gray-100">{item.question}</dt>
                      <dd className="mt-2 text-sm text-gray-700 dark:text-gray-300">{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <BlogCTA cta={resolvedCta} accentBg="bg-emerald-900" />
          </div>

          <div className="lg:w-72 lg:shrink-0">
            <PostSidebar
              cta={sidebarCta}
              slug={slug}
              title={post.title}
              accentColor="bg-emerald-600"
              accentBg="bg-emerald-50"
            />
          </div>
        </div>
      </article>
    </>
  );
}

async function CategoryView({ category, slug }: { category: ICategory; slug: string }) {
  const posts = await sanityFetch<IPost[]>(postsByCategory, { category: slug }).catch(() => []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
        {category.title}
      </h1>
      {category.description && (
        <p className="mt-3 max-w-2xl text-lg text-gray-600 dark:text-gray-400">{category.description}</p>
      )}

      {posts.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post._id} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <h2 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 dark:text-gray-100">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">{post.excerpt}</p>
                <p className="mt-3 text-xs text-gray-500">{post.publishedAt}</p>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-10 text-gray-500">No articles in this category yet.</p>
      )}
    </div>
  );
}
