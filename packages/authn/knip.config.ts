import type { KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: ['src/instrument.server.ts'],
  ignoreBinaries: ['dot'],
  ignoreDependencies: ['@sentry/wizard', '@typescript/native'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
