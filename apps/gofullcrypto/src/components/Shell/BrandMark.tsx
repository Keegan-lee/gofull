interface IBrandMarkProps {
  /** Rendered size in px. */
  size?: number;
  className?: string;
}

/** GoFullCrypto brand mark: a geometric G in surface white on an indigo tile. Decorative; the wordmark text names the site. */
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
      <rect width="64" height="64" rx="12" fill="#3B2FD6" />
      <path
        fill="#FBFCFD"
        fillRule="evenodd"
        d="M25 12h27v10H25a4 4 0 0 0-4 4v12a4 4 0 0 0 4 4h17a4 4 0 0 0 4-4v-2h-9v-9h15v11A14 14 0 0 1 38 52H25A14 14 0 0 1 11 38V26A14 14 0 0 1 25 12z"
      />
    </svg>
  );
}
