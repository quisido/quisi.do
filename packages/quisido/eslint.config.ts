import { type Config, defineESLintConfig } from './src/features/eslint-config/index.js';

const CONFIG: readonly Config[] = defineESLintConfig(
  { rules: { 'import-x/no-nodejs-modules': 'off' } },

  // Entry files
  {
    files: ['src/cli.ts', 'src/index.ts', 'src/features/vitest/setup-file.ts'],
    rules: { 'import-x/no-unused-modules': 'off' },
  },

  // Configuration files
  {
    files: ['eslint.config.ts', 'knip.config.ts', 'prettier.config.ts', 'vitest.config.ts'],
    rules: { 'import-x/no-unused-modules': 'off' },
  },

  // Test files
  { files: ['**/*.test.ts'], rules: { 'import-x/no-unused-modules': 'off' } },
);

export default CONFIG;
