'use client';

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { blogSchemaTypes } from '@gofull/blog/schemas';
import { projectId, dataset } from '@/lib/sanity/env';

export default defineConfig({
  name: 'gofullbitcoin',
  title: 'GoFullBitcoin Studio',
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: { types: blogSchemaTypes },
  basePath: '/studio',
});
