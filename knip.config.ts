import type { KnipConfiguration } from 'knip';

const CONFIG: Readonly<KnipConfiguration> = {
  entry: ['scripts/publish.ts', 'scripts/start.ts', 'scripts/update.ts', '.markdownlint-cli2.mjs'],
  ignore: ['packages/**'],
  ignoreDependencies: ['chrome-devtools-mcp'],
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default CONFIG;
