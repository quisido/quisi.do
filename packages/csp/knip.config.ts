import { type KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: [
    'src/**/*.test.ts',
    'src/index.ts',
    '.dependency-cruiser.ts',
    'eslint.config.ts',
    'knip.config.ts',
    'prettier.config.ts',
    'vitest.config.ts',
  ],
  ignoreBinaries: ['dot'],
  ignoreDependencies: ['tslib'],
  project: ['**/*.ts'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
