'use client';

import { useEffect, useState } from 'react';
import type { IHeading } from '../types';

interface ITableOfContentsProps {
  headings: IHeading[];
  className?: string;
  /**
   * numbered: sections are numbered and the active item is underlined in the
   * link colour (GoFullBitcoin). highlight: the active item gets the highlight
   * background (GoFullCrypto).
   */
  variant?: 'numbered' | 'highlight';
  /** Translated labels. */
  labels?: { onThisPage: string; tableOfContents: string; backToTop: string };
}

const SCROLL_OFFSET = 96;

/**
 * Sticky "On this page" list. Tracks the heading currently in view with an
 * IntersectionObserver and marks it; level-3+ headings are indented.
 */
const EN_LABELS = { onThisPage: 'On this page', tableOfContents: 'Table of contents', backToTop: 'Back to top' };

export function TableOfContents({ headings, className = '', variant = 'highlight', labels = EN_LABELS }: ITableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null);

  useEffect(() => {
    if (headings.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);
    if (elements.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        if (visible.size > 0) {
          const [topId] = Array.from(visible.entries()).sort((a, b) => a[1] - b[1])[0];
          setActiveId(topId);
          return;
        }
        let lastAbove: string | null = null;
        for (const el of elements) {
          if (el.getBoundingClientRect().top < SCROLL_OFFSET + 8) lastAbove = el.id;
        }
        if (lastAbove) setActiveId(lastAbove);
      },
      { rootMargin: `-${SCROLL_OFFSET}px 0px -60% 0px`, threshold: [0, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const jumpTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.history.pushState(null, '', `#${id}`);
    window.scrollTo({ top, behavior: 'smooth' });
    setActiveId(id);
  };

  const backToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const numbered = variant === 'numbered';
  const activeClass = numbered ? 'text-ink font-semibold' : 'bg-highlight text-on-highlight font-semibold';

  return (
    <nav
      aria-label={labels.tableOfContents}
      className={`sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto font-ui ${className}`}
    >
      <h2 className="mb-4 text-sm font-semibold text-ink-muted">{labels.onThisPage}</h2>
      <ol
        className="toc-list relative flex flex-col gap-0.5 border-l-2 border-rule"
        data-numbered={numbered ? '' : undefined}
      >
        {headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li key={heading.id} data-level={heading.level} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-0 bottom-0 -left-0.5 w-0.5 origin-top bg-brand transition-transform duration-300 ${
                  active ? 'scale-y-100' : 'scale-y-0'
                }`}
              />
              <a
                href={`#${heading.id}`}
                onClick={(e) => jumpTo(e, heading.id)}
                aria-current={active ? 'location' : undefined}
                data-level={heading.level}
                className={[
                  'rounded-r-control py-1.5 pr-2 text-[15px] leading-snug transition-colors',
                  numbered ? 'ml-3' : heading.level >= 3 ? 'ml-3 block pl-5' : 'ml-3 block pl-2',
                  active ? activeClass : 'text-ink-muted hover:text-ink',
                ].join(' ')}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ol>
      <a
        href="#"
        onClick={backToTop}
        className="link mt-5 inline-block text-sm text-ink-muted"
      >
        {labels.backToTop}
      </a>
    </nav>
  );
}
