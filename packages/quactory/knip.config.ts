import type { KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: [
    'src/dependency-cruiser/index.ts',
    'src/eslint-config/index.ts',
    'src/markdownlint-cli2/index.ts',
    'src/prettier-config/index.ts',
    'src/vitest-config/index.ts',
    'src/assert.ts',
    '.dependency-cruiser.ts',
    '.markdownlint-cli2.mjs',
  ],
  ignoreBinaries: ['dot'],
  ignoreDependencies: ['tslib'],
  includeEntryExports: false,
  project: ['**/*.ts'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
