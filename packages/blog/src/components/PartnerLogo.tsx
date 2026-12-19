import Image from 'next/image';

interface IPartnerLogoProps {
  src: string | null | undefined;
  /** Partner name, used for alt text when the logo is not decorative. */
  name: string;
  /** Rendered size in px. */
  size?: number;
  /** Decorative logos (next to the partner name) get empty alt text. */
  decorative?: boolean;
  className?: string;
}

/**
 * Partner logo on a small light tile with a hairline border, so dark marks
 * stay legible on the ink CTA band and light marks on paper.
 */
export function PartnerLogo({ src, name, size = 44, decorative = true, className = '' }: IPartnerLogoProps) {
  if (!src) return null;
  const pad = Math.max(3, Math.round(size * 0.1));
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-control border border-rule bg-surface ${className}`}
      style={{ width: size, height: size, padding: pad }}
    >
      <Image
        src={src}
        alt={decorative ? '' : `${name} logo`}
        width={size * 2}
        height={size * 2}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
