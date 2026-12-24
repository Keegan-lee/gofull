import type { Locale } from '@gofull/blog/lib/i18n';
import type { ISiteCopy } from './types';
import { en } from './en';
import { fr } from './fr';
import { es } from './es';
import { hi } from './hi';

const COPY: Record<Locale, ISiteCopy> = { en, fr, es, hi };

/** GoFullBitcoin's copy in a language. */
export function siteCopy(locale: Locale): ISiteCopy {
  return COPY[locale];
}

export type { ISiteCopy };
