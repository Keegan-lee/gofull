import TokenBTC from '@web3icons/react/icons/tokens/TokenBTC';

interface IBitcoinIconProps {
  /** Icon size in px. */
  size?: number;
  /**
   * branded is the orange Bitcoin mark; mono draws in currentColor so the
   * mark follows the surrounding text colour.
   */
  variant?: 'branded' | 'mono';
  /** Accessible name. Omit when the icon is decorative. */
  label?: string;
  className?: string;
}

/**
 * Bitcoin mark from @web3icons/react. This module imports only the BTC icon,
 * which keeps GoFullBitcoin free of any altcoin artwork.
 */
export function BitcoinIcon({ size = 20, variant = 'branded', label, className }: IBitcoinIconProps) {
  return (
    <TokenBTC
      variant={variant}
      size={size}
      className={className}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
      focusable="false"
    />
  );
}
