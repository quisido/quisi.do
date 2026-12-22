import type { KnipConfiguration } from 'knip';

const config: Readonly<KnipConfiguration> = {
  entry: ['assert.ts', 'eslint-config/index.ts', 'vitest-config/index.ts'],
  ignoreBinaries: ['dot'],
  ignoreDependencies: ['tslib'],
  project: ['**/*.ts'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default config;
