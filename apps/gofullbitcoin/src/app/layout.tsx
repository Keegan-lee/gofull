import type { Metadata } from 'next';
import { Bricolage_Grotesque, Instrument_Sans, Source_Serif_4 } from 'next/font/google';
import { buildRootMetadata } from '@gofull/blog/lib/metadata';
import { BRAND } from '@/lib/brand';
import { SiteHeader } from '@/components/Shell/SiteHeader';
import { SiteFooter } from '@/components/Shell/SiteFooter';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  // latin-ext carries the Bitcoin sign (U+20BF) used in the wordmark.
  subsets: ['latin', 'latin-ext'],
  weight: ['700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument',
  display: 'swap',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-source-serif',
  display: 'swap',
});

export const metadata: Metadata = buildRootMetadata(BRAND);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${bricolage.variable} ${instrument.variable} ${sourceSerif.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" />
      </head>
      <body className="min-h-screen">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="min-h-[60vh]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
