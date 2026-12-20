import { BrandMark } from './BrandMark';

/** GoFullCrypto brand mark beside "GoFullCrypto" as one lockup, with "Full" in the brand colour. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2">
      <BrandMark size={26} className="shrink-0 rounded-[5px]" />
      <span>
        Go<span className="text-brand">Full</span>Crypto
      </span>
    </span>
  );
}
