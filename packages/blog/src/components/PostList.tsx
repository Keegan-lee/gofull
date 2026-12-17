import Image from 'next/image';
import Link from 'next/link';
import { formatDate } from '../lib/formatDate';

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
}

interface IPostListProps {
  items: IPostListItem[];
  /** Heading level for post titles inside the list. */
  titleAs?: 'h2' | 'h3';
  /** Give the first item its cover image and a larger title. */
  lead?: boolean;
  emptyText?: string;
  className?: string;
}

/**
 * Ruled list rows for guides: date in a narrow column, then title, excerpt and
 * category. Used on the blog index, category, tag and author pages and the home pages.
 */
export function PostList({
  items,
  titleAs: Title = 'h2',
  lead = false,
  emptyText = 'No guides here yet.',
  className = '',
}: IPostListProps) {
  if (items.length === 0) {
    return <p className={`font-ui text-ink-muted ${className}`}>{emptyText}</p>;
  }

  return (
    <ol className={`border-t border-rule ${className}`}>
      {items.map((item, index) => {
        const isLead = lead && index === 0;
        return (
          <li
            key={item.id}
            className="grid gap-x-8 gap-y-2 border-b border-rule py-6 md:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <div className="font-ui text-sm text-ink-muted md:pt-1">
              {item.date && <time dateTime={item.date}>{formatDate(item.date)}</time>}
            </div>
            <div className="min-w-0">
              {isLead && item.cover && (
                <Image
                  src={item.cover.src}
                  alt={item.cover.alt}
                  width={item.cover.width}
                  height={item.cover.height}
                  sizes="(min-width: 1024px) 48rem, 92vw"
                  className="mb-5 h-auto w-full max-w-[48rem] rounded-image"
                />
              )}
              <Title
                className={`font-display font-bold leading-tight text-ink ${isLead ? 'text-3xl' : 'text-xl'}`}
              >
                <Link href={item.href} className="link-quiet">
                  {item.title}
                </Link>
              </Title>
              {item.excerpt && (
                <p className="mt-2 line-clamp-3 max-w-[65ch] font-serif text-base leading-relaxed text-ink-muted">
                  {item.excerpt}
                </p>
              )}
              {item.categoryTitle && item.categoryHref && (
                <p className="mt-2 font-ui text-sm">
                  <Link href={item.categoryHref} className="link text-link">
                    {item.categoryTitle}
                  </Link>
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
