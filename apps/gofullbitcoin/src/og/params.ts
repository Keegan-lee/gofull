import { toLocale, type Locale } from '@gofull/blog/lib/i18n';
import { ogLocale } from '@/lib/brand';

export interface IOgProps {
  params: Promise<{ locale?: string; slug?: string }>;
}

/** The page's language and the language its card is drawn in (Hindi pages get English cards). */
export async function ogParams(props: IOgProps): Promise<{ locale: Locale; card: Locale; slug: string }> {
  const { locale: raw, slug = '' } = await props.params;
  const locale = toLocale(raw);
  return { locale, card: ogLocale(locale), slug };
}
