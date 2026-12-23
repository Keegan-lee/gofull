import { BrandMark } from './BrandMark';

/** GoFullBitcoin lockup: the Full G beside the site name, in one colour. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark size={30} className="shrink-0" />
      <span>GoFullBitcoin</span>
    </span>
  );
}
