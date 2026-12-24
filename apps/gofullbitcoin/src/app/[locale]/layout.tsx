import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Bricolage_Grotesque, Instrument_Sans, Noto_Sans_Devanagari, Noto_Serif_Devanagari, Source_Serif_4 } from 'next/font/google';
import { buildRootMetadata, discoveryPaths } from '@gofull/blog/lib/metadata';
import { LOCALES, LOCALE_INFO, isLocale, toLocale } from '@gofull/blog/lib/i18n';
import { UI } from '@gofull/blog/lib/ui';
import { brandFor } from '@/lib/brand';
import { SiteHeader } from '@/components/Shell/SiteHeader';
import { SiteFooter } from '@/components/Shell/SiteFooter';
import '../globals.css';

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

// Devanagari for Hindi pages only: not preloaded, and its variable is set only on <html lang="hi-IN">.
const devaSans = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-deva-sans',
  display: 'swap',
  preload: false,
});

const devaSerif = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '600'],
  variable: '--font-deva-serif',
  display: 'swap',
  preload: false,
});

interface ILayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<ILayoutProps, 'children'>): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  return buildRootMetadata(brandFor(locale), locale);
}

export default async function RootLayout({ children, params }: ILayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = UI[locale];
  const fonts = [
    bricolage.variable,
    instrument.variable,
    sourceSerif.variable,
    ...(locale === 'hi' ? [devaSans.variable, devaSerif.variable] : []),
  ];

  return (
    <html lang={LOCALE_INFO[locale].htmlLang} className={fonts.join(' ')}>
      <head>
        <link rel="alternate" type="text/plain" href={discoveryPaths(locale).llms} />
      </head>
      <body className="min-h-screen">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {ui.skipToContent}
        </a>
        <SiteHeader locale={locale} />
        <main id="content" className="min-h-[60vh]">
          {children}
        </main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
