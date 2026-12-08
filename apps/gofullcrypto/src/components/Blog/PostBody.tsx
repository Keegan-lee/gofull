import { PortableText } from '@portabletext/react';
import type { PortableTextBlock } from 'next-sanity';

interface IPostBodyProps {
  body: PortableTextBlock[];
}

/**
 * Renders PortableText body with IDs on headings for the table of contents.
 */
export function PostBody({ body }: IPostBodyProps) {
  return (
    <div className="prose prose-gray max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-emerald-600 prose-a:no-underline hover:prose-a:underline">
      <PortableText
        value={body}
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
          marks: {
            link: ({ children, value }) => {
              const href = value?.href;
              const sponsored = value?.sponsored;
              const rel = sponsored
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
