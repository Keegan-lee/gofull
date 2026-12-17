import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-4 py-24 sm:px-6 lg:px-8">
      <h1 className="font-display text-5xl font-extrabold leading-tight text-ink">That page doesn&rsquo;t exist.</h1>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-ui text-lg">
        <Link href="/blog" className="link text-link">
          Browse the guides
        </Link>
        <Link href="/" className="link text-link">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
