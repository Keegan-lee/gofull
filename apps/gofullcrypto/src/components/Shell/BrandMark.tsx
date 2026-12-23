import { GoFullGlyph } from '@gofull/blog/components';

interface IBrandMarkProps {
  /** Rendered size in px. */
  size?: number;
  /** light: on paper. dark: on the night band (footer, dark panels). */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * GoFullCrypto mark: the Full G, a G whose counter is filled solid. viridian fill on an ink ring (mint on dark grounds).
 * Decorative; the site name is written next to it.
 */
export function BrandMark({ size = 30, tone = 'light', className }: IBrandMarkProps) {
  return (
    <GoFullGlyph
      size={size}
      ring={tone === 'dark' ? 'var(--color-on-night)' : 'var(--color-ink)'}
      fill={tone === 'dark' ? 'var(--color-brand-on-night)' : 'var(--color-brand)'}
      className={className}
    />
  );
}
