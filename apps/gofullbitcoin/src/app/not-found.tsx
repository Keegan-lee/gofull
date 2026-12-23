import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.98] text-ink">That page doesn&rsquo;t exist.</h1>
      <p className="mt-10 flex flex-wrap gap-4">
        <Link href="/blog" className="btn">
          Browse the guides
        </Link>
        <Link href="/" className="btn-ghost text-ink">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
