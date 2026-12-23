import type { KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: ['.dependency-cruiser.ts', 'src/instrument.server.ts'],
  ignoreBinaries: ['dot'],
  ignoreDependencies: ['@sentry/wizard', '@typescript/native', 'markdownlint', 'tslib'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
