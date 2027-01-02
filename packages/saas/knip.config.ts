import type { KnipConfiguration } from 'knip';

const config: Readonly<KnipConfiguration> = {
  entry: [
    'scripts/*/index.ts',
    'scripts/*.ts',
    'src/**/*.e2e.ts',
    'src/app/head.ts',
    'src/index.scss',
    'src/index.tsx',
    '.dependency-cruiser.ts',
    '.markdownlint-cli2.mjs',
    'lighthouse.config.js',
    'prettier.config.ts',
  ],
  ignoreBinaries: ['dot'],
  ignoreDependencies: ['bun-types', 'concurrently', 'markdownlint', 'wait-on'],
  ignoreIssues: {
    'scripts/create-design-system/models/index.ts': ['exports'],
    'src/components/design-system.tsx': ['exports'],
  },
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default config;
