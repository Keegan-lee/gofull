import type { Metadata } from 'next';
import { isStudioConfigured } from '@/lib/sanity/env';

export const metadata: Metadata = {
  title: { absolute: 'Studio' },
  robots: { index: false, follow: false },
};

export default async function StudioPage() {
  if (!isStudioConfigured()) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="font-display text-2xl font-bold text-ink">Studio</h1>
        <p className="mt-4 font-ui text-ink-muted">
          Sanity is not connected. Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET
          in your environment variables.
        </p>
      </main>
    );
  }

  const { NextStudio } = await import('next-sanity/studio');
  const { default: config } = await import('../../../../sanity.config');
  return <NextStudio config={config} />;
}
