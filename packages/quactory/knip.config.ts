import type { KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: ['assert.ts', '.dependency-cruiser.ts'],
  ignoreBinaries: ['dot'],
  ignoreDependencies: ['tslib'],
  project: ['**/*.ts'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
