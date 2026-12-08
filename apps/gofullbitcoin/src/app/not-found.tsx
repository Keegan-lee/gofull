import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-6xl font-extrabold text-gray-700">404</h1>
      <p className="mt-4 text-lg text-gray-400">Page not found.</p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center rounded-lg bg-amber-500 px-6 text-sm font-bold text-gray-900 hover:bg-amber-400"
      >
        Go home
      </Link>
    </div>
  );
}
