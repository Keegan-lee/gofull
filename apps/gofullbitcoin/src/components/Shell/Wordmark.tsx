import { BitcoinIcon } from '@gofull/blog/components';

/** "GoFullBitcoin" as one lockup, with "Full" in the link colour, beside the Bitcoin mark. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2">
      <BitcoinIcon variant="branded" size={22} className="shrink-0" />
      <span>
        Go<span className="text-link">Full</span>Bitcoin
      </span>
    </span>
  );
}
