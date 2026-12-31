import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import type { PortableTextBlock } from 'next-sanity';
import type { ISanityImage } from '@gofull/blog/types';
import { GlossaryTermLink } from '@gofull/blog/components';
import { linkGlossaryInBody } from '@gofull/blog/lib/glossary';
import { partnerLinkRel } from '@gofull/blog/lib/partnerLinks';
import { DEFAULT_LOCALE, type Locale } from '@gofull/blog/lib/i18n';
import { imageFor } from '@/lib/sanity/image';
import { glossaryFor } from '@/lib/glossary-i18n';

interface IPostBodyProps {
  body: PortableTextBlock[];
  /** Language of the guide: terms link to the glossary in the same language. */
  locale?: Locale;
}

/**
 * Renders the Portable Text body inside the shared .post-body stylesheet,
 * linking the first mention of each glossary term to its definition.
 * Sections are numbered with CSS counters (a guide is a sequence), so heading
 * ids are unchanged.
 */
export function PostBody({ body, locale = DEFAULT_LOCALE }: IPostBodyProps) {
  const glossary = glossaryFor(locale).matcher;
  // The first mention of each glossary term links to its definition.
  const linked = linkGlossaryInBody(body, glossary);

  return (
    <div className="post-body" data-numbered="">
      <PortableText
        value={linked}
        components={{
          block: {
            h2: ({ children, value }) => {
              const id = generateId(value);
              return <h2 id={id}>{children}</h2>;
            },
            h3: ({ children, value }) => {
              const id = generateId(value);
              return <h3 id={id}>{children}</h3>;
            },
            h4: ({ children, value }) => {
              const id = generateId(value);
              return <h4 id={id}>{children}</h4>;
            },
          },
          types: {
            image: ({ value }: { value: ISanityImage & { alt?: string; caption?: string } }) => {
              const image = imageFor(value, 1400);
              if (!image) return null;
              return (
                <figure>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 1024px) 70ch, 92vw"
                  />
                  {value.caption && <figcaption>{value.caption}</figcaption>}
                </figure>
              );
            },
          },
          marks: {
            glossaryTerm: ({ children, value }) => {
              const term = glossary.terms.get(value?.slug);
              return term ? <GlossaryTermLink term={term} locale={locale}>{children}</GlossaryTermLink> : <>{children}</>;
            },
            link: ({ children, value }) => {
              const href = value?.href;
              const sponsored = value?.sponsored;
              const rel = sponsored || partnerLinkRel(href)
                ? 'sponsored nofollow noopener'
                : href?.startsWith('http')
                  ? 'noopener noreferrer'
                  : undefined;
              return (
                <a
                  href={href}
                  rel={rel}
                  target={href?.startsWith('http') ? '_blank' : undefined}
                  data-track-block="inlineLink"
                  data-track-id={href}
                >
                  {children}
                </a>
              );
            },
          },
        }}
      />
    </div>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function generateId(value: any): string {
  const children = value?.children as Array<{ text?: string }> | undefined;
  const text = (children ?? [])
    .map((c) => c.text ?? '')
    .join('')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return text || 'heading';
}
