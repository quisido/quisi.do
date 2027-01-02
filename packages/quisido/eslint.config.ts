import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  ...DEFAULT_CONFIG,
  { rules: { 'import-x/no-nodejs-modules': 'off' } },

  // Entry files
  {
    files: [
      '**/*.test.ts',
      'eslint.config.ts',
      'knip.config.ts',
      'prettier.config.ts',
      'src/cli.ts',
      'src/index.ts',
      'src/features/vitest/setup-file.ts',
      'vitest.config.ts',
    ],
    rules: { 'import-x/no-unused-modules': 'off' },
  },
];

export default CONFIG;
