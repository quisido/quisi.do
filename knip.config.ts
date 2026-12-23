import { type KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: ['scripts/publish.ts', 'scripts/start.ts', 'scripts/update.ts'],
  ignore: ['packages/**'],
  ignoreDependencies: ['@hint/*', 'chrome-devtools-mcp'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
