import type { Metadata } from 'next';
import { GlossaryIndex, JsonLdScript } from '@gofull/blog/components';
import { buildPageMetadata } from '@gofull/blog/lib/metadata';
import { buildBreadcrumbJsonLd, buildGlossaryJsonLd } from '@gofull/blog/lib/jsonLd';
import { BRAND } from '@/lib/brand';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { GLOSSARY, GLOSSARY_INTRO, GLOSSARY_TITLE } from '@/lib/glossary';

export const metadata: Metadata = buildPageMetadata(BRAND, {
  title: GLOSSARY_TITLE,
  description: GLOSSARY_INTRO,
  path: '/glossary',
});

export default function GlossaryPage() {
  return (
    <>
      <JsonLdScript
        data={buildGlossaryJsonLd({ name: GLOSSARY_TITLE, siteUrl: SITE_URL, description: GLOSSARY_INTRO, terms: GLOSSARY })}
      />
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: SITE_NAME, url: SITE_URL },
          { name: GLOSSARY_TITLE, url: SITE_URL + '/glossary' },
        ])}
      />
      <GlossaryIndex title={GLOSSARY_TITLE} intro={GLOSSARY_INTRO} terms={GLOSSARY} />
    </>
  );
}
