import { defineConfig, globalIgnores } from 'eslint/config';
import nextTypescript from 'eslint-config-next/typescript';

// Shared blog package: TypeScript rules from eslint-config-next, run with the ESLint CLI.
const eslintConfig = defineConfig([
  ...nextTypescript,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },
  globalIgnores(['node_modules/**']),
]);

export default eslintConfig;
