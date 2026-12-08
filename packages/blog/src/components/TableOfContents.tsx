'use client';

import { useEffect, useState } from 'react';
import type { IHeading } from '../types';

interface ITableOfContentsProps {
  headings: IHeading[];
  className?: string;
  accentColor?: string;
}

const SCROLL_OFFSET = 96;

/**
 * Sticky "On this page" card. Tracks the heading currently in view with an
 * IntersectionObserver and highlights it; level-3+ headings are indented.
 */
export function TableOfContents({ headings, className = '', accentColor = 'text-emerald-600' }: ITableOfContentsProps) {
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

  return (
    <nav
      aria-label="Table of contents"
      className={`sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900 ${className}`}
    >
      <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500">
        On this page
      </h2>
      <ul className="flex flex-col gap-0.5">
        {headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={(e) => jumpTo(e, heading.id)}
                aria-current={active ? 'location' : undefined}
                data-level={heading.level}
                className={[
                  'block border-l-2 py-1.5 text-sm leading-snug transition-colors',
                  heading.level >= 3 ? 'pl-6' : 'pl-3',
                  active
                    ? `border-current font-semibold ${accentColor}`
                    : 'border-transparent font-medium text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200',
                ].join(' ')}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
      <a
        href="#"
        onClick={backToTop}
        className={`mt-3 flex items-center gap-1.5 border-t border-gray-200 pt-3 text-xs font-semibold dark:border-gray-700 ${accentColor}`}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></svg>
        Back to top
      </a>
    </nav>
  );
}
