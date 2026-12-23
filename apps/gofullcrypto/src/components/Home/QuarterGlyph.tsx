const RING = 'M209.95 63.97A104 104 0 1 0 232 128L202 128A74 74 0 1 1 186.31 82.44Z';

/* Quarters of the Full G's disc, in the 2x2 order of the areas on the page. */
const QUARTERS = [
  'M128 128H74A54 54 0 0 1 128 74Z',
  'M128 128V74A54 54 0 0 1 182 128Z',
  'M128 128V182A54 54 0 0 1 74 128Z',
  'M128 128H182A54 54 0 0 1 128 182Z',
];

interface IQuarterGlyphProps {
  /** Which area: 0 top left, 1 top right, 2 bottom left, 3 bottom right. */
  index: number;
  size?: number;
  className?: string;
}

/**
 * The Full G with one quarter of its disc filled: marks which of the four
 * areas of a crypto life a block covers. Decorative.
 */
export function QuarterGlyph({ index, size = 40, className }: IQuarterGlyphProps) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" d={RING} />
      <circle cx="128" cy="128" r="54" fill="var(--color-sunk)" />
      <path fill="var(--color-brand)" d={QUARTERS[index]} />
    </svg>
  );
}
