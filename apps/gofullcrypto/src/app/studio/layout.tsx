import '../globals.css';

/** Sanity Studio has its own root layout: the site pages live under app/[locale]. */
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
