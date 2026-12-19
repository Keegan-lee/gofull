import TokenBTC from '@web3icons/react/icons/tokens/TokenBTC';
import TokenETH from '@web3icons/react/icons/tokens/TokenETH';
import TokenSOL from '@web3icons/react/icons/tokens/TokenSOL';
import TokenUSDC from '@web3icons/react/icons/tokens/TokenUSDC';

export type CryptoSymbol = 'BTC' | 'ETH' | 'SOL' | 'USDC';

const ICONS = {
  BTC: TokenBTC,
  ETH: TokenETH,
  SOL: TokenSOL,
  USDC: TokenUSDC,
} as const;

export const CRYPTO_NAMES: Record<CryptoSymbol, string> = {
  BTC: 'Bitcoin',
  ETH: 'Ether',
  SOL: 'Solana',
  USDC: 'USDC',
};

interface ICryptoIconProps {
  symbol: CryptoSymbol;
  /** Icon size in px. */
  size?: number;
  /**
   * branded keeps each asset's own colours; mono draws in currentColor so the
   * mark follows the surrounding text colour.
   */
  variant?: 'branded' | 'mono';
  /** Accessible name. Omit when the asset name is written next to the icon. */
  label?: string;
  className?: string;
}

/**
 * Cryptocurrency mark from @web3icons/react (imported per icon, so only the
 * icons used are bundled). GoFullBitcoin must only ever render BTC.
 */
export function CryptoIcon({ symbol, size = 20, variant = 'branded', label, className }: ICryptoIconProps) {
  const Icon = ICONS[symbol];
  return (
    <Icon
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

interface ICryptoAssetListProps {
  symbols: readonly CryptoSymbol[];
  variant?: 'branded' | 'mono';
  className?: string;
}

/** A quiet inline row of asset marks with their names, for editorial sections. */
export function CryptoAssetList({ symbols, variant = 'branded', className = '' }: ICryptoAssetListProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-3 font-ui text-[15px] text-ink-muted ${className}`}>
      {symbols.map((symbol) => (
        <li key={symbol} className="flex items-center gap-2">
          <CryptoIcon symbol={symbol} variant={variant} size={20} />
          <span>{CRYPTO_NAMES[symbol]}</span>
        </li>
      ))}
    </ul>
  );
}
