import { BrandMark } from './BrandMark';

/** GoFullBitcoin brand mark beside "GoFullBitcoin" as one lockup, with "Full" in the link colour. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2">
      <BrandMark size={26} className="shrink-0 rounded-[5px]" />
      <span>
        Go<span className="text-link">Full</span>Bitcoin
      </span>
    </span>
  );
}
