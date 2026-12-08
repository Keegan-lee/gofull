import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-6xl font-extrabold text-gray-300 dark:text-gray-700">404</h1>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Page not found.</p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center rounded-lg bg-emerald-600 px-6 text-sm font-bold text-white hover:bg-emerald-700"
      >
        Go home
      </Link>
    </div>
  );
}
