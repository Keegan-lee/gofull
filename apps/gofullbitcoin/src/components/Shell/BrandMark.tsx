interface IBrandMarkProps {
  /** Rendered size in px. */
  size?: number;
  className?: string;
}

/** GoFullBitcoin brand mark: a block-cut B with the two Bitcoin strokes, orange on ink. Decorative; the wordmark text names the site. */
export function BrandMark({ size = 26, className }: IBrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="12" fill="#1F1B17" />
      <rect x="26" y="7" width="4" height="9" fill="#F7931A" />
      <rect x="34" y="7" width="4" height="9" fill="#F7931A" />
      <path
        fill="#F7931A"
        fillRule="evenodd"
        d="M16 13h23a10.5 10.5 0 0 1 5.5 19.5A10.5 10.5 0 0 1 41 51H16V13zm10 8v8h12a4 4 0 0 0 0-8H26zm0 16v6h14a3 3 0 0 0 0-6H26z"
      />
      <rect x="26" y="48" width="4" height="9" fill="#F7931A" />
      <rect x="34" y="48" width="4" height="9" fill="#F7931A" />
    </svg>
  );
}
