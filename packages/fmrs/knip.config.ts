import { type KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: ['src/index.ts', '.dependency-cruiser.ts', 'eslint.config.ts'],
  ignoreBinaries: ['eslint'],
  ignoreDependencies: ['@typescript/native', 'markdownlint', 'tslib'],
  project: ['**/*.ts'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
