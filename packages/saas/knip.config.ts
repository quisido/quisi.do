import type { KnipConfiguration } from 'knip';

const config: Readonly<KnipConfiguration> = {
  entry: [
    'scripts/*/index.ts',
    'scripts/*.ts',
    'src/**/*.e2e.ts',
    'src/features/head.ts',
    'src/index.scss',
    'src/index.tsx',
    '.dependency-cruiser.ts',
    'lighthouse.config.js',
  ],
  ignoreBinaries: ['dot'],
  ignoreDependencies: ['@hint/*', 'bun-types', 'concurrently', 'hint', 'markdownlint', 'wait-on'],
  ignoreIssues: {
    'scripts/create-design-system/models/index.ts': ['exports'],
    'src/components/design-system.tsx': ['exports'],
  },
  treatConfigHintsAsErrors: true,
  treatTagHintsAsErrors: true,
};

export default config;
