import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '../lib/formatDate';
import { DEFAULT_LOCALE, LOCALE_INFO, type Locale } from '../lib/i18n';
import { UI } from '../lib/ui';

export interface IPostListItem {
  id: string;
  href: string;
  title: string;
  excerpt?: string | null;
  /** ISO date from Sanity (publishedAt). */
  date?: string | null;
  categoryTitle?: string | null;
  categoryHref?: string | null;
  cover?: { src: string; alt: string; width: number; height: number } | null;
  /** Language of the guide, when it differs from the page (an English guide on a French page). */
  language?: Locale | null;
}

interface IPostListProps {
  items: IPostListItem[];
  /** Heading level for post titles inside the list. */
  titleAs?: 'h2' | 'h3';
  /** Give the first item its cover image and a larger title. */
  lead?: boolean;
  emptyText?: string;
  className?: string;
  /** Language of the page, for dates and the "in English" label. */
  locale?: Locale;
}

/**
 * Ruled list rows for guides: date in a narrow column, then title, excerpt and
 * category. The whole row is the link target and tints on hover. With `lead`,
 * the first guide gets a two-column feature with its cover.
 */
export function PostList({
  items,
  titleAs: Title = 'h2',
  lead = false,
  emptyText,
  className = '',
  locale = DEFAULT_LOCALE,
}: IPostListProps) {
  const date = (value: string) => formatDate(value, locale);
  const foreign = (item: IPostListItem) =>
    item.language && item.language !== locale ? (
      <span lang={LOCALE_INFO[locale].htmlLang} className="ml-2 font-ui text-sm font-medium text-ink-muted">
        ({UI[locale].inEnglish})
      </span>
    ) : null;
  if (items.length === 0) {
    return (
      <p
        className={`rounded-panel border border-dashed border-rule px-6 py-10 font-ui text-ink-muted ${className}`}
      >
        {emptyText ?? UI[locale].noGuides}
      </p>
    );
  }

  return (
    <ol className={`border-t border-ink ${className}`}>
      {items.map((item, index) => {
        const isLead = lead && index === 0;

        if (isLead) {
          return (
            <li key={item.id} className="card-link group grid gap-8 border-b border-rule py-8 lg:grid-cols-12">
              <div className={`min-w-0 lg:py-2 ${item.cover ? 'lg:col-span-5' : 'lg:col-span-9'}`}>
                {item.date && (
                  <time dateTime={item.date} className="font-ui text-sm text-ink-muted">
                    {date(item.date)}
                  </time>
                )}
                <Title className="display mt-3 max-w-[24ch] text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-bold leading-[1.05] text-ink">
                  <Link href={item.href} data-card-link className="link-quiet group-hover:decoration-current" hrefLang={item.language ? LOCALE_INFO[item.language].hreflang : undefined}>
                    {item.title}
                  </Link>
                  {foreign(item)}
                </Title>
                {item.excerpt && (
                  <p className="mt-4 line-clamp-4 max-w-[52ch] font-serif text-lg leading-relaxed text-ink-muted">
                    {item.excerpt}
                  </p>
                )}
                {item.categoryTitle && item.categoryHref && (
                  <p className="relative z-10 mt-5">
                    <Link href={item.categoryHref} className="chip hover:bg-brand hover:text-on-brand">
                      {item.categoryTitle}
                    </Link>
                  </p>
                )}
              </div>
              {item.cover && (
                <div className="overflow-hidden rounded-image bg-sunk lg:col-span-7">
                  <Image
                    src={item.cover.src}
                    alt={item.cover.alt}
                    width={item.cover.width}
                    height={item.cover.height}
                    sizes="(min-width: 1024px) 44rem, 92vw"
                    className="h-auto w-full"
                  />
                </div>
              )}
            </li>
          );
        }

        return (
          <li
            key={item.id}
            className="card-link group grid gap-x-8 gap-y-2 border-b border-rule py-6 transition-colors hover:bg-surface md:grid-cols-[9rem_minmax(0,1fr)_auto] md:px-3"
          >
            <div className="font-ui text-sm text-ink-muted md:pt-1.5">
              {item.date && <time dateTime={item.date}>{date(item.date)}</time>}
            </div>
            <div className="min-w-0">
              <Title className="display text-xl font-bold leading-snug text-ink sm:text-[1.375rem]">
                <Link href={item.href} data-card-link className="link-quiet group-hover:decoration-current" hrefLang={item.language ? LOCALE_INFO[item.language].hreflang : undefined}>
                  {item.title}
                </Link>
                {foreign(item)}
              </Title>
              {item.excerpt && (
                <p className="mt-2 line-clamp-2 max-w-[65ch] font-serif text-base leading-relaxed text-ink-muted">
                  {item.excerpt}
                </p>
              )}
            </div>
            {item.categoryTitle && item.categoryHref && (
              <p className="relative z-10 md:pt-1">
                <Link href={item.categoryHref} className="chip hover:bg-brand hover:text-on-brand">
                  {item.categoryTitle}
                </Link>
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
