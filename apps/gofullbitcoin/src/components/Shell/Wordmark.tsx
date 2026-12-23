import { BrandMark } from './BrandMark';
import { SiteName } from './SiteName';

/** GoFullBitcoin lockup: the Full G beside the site name, with the orange Bitcoin B. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark size={30} className="shrink-0" />
      <SiteName />
    </span>
  );
}
