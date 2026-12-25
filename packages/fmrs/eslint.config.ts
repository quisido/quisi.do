import { defineESLintConfig, type ESLintConfig } from 'quisido';

const CONFIG: readonly ESLintConfig[] = defineESLintConfig(
  // Entry files
  { files: ['src/index.ts'], rules: { 'import-x/no-unused-modules': 'off' } },

  // Configuration files
  {
    files: ['eslint.config.ts', 'knip.config.ts', 'prettier.config.ts', 'vitest.config.ts'],
    rules: { 'import-x/no-unused-modules': 'off' },
  },

  // Test files
  { files: ['**/*.test.ts'], rules: { 'import-x/no-unused-modules': 'off' } },
);

export default CONFIG;
