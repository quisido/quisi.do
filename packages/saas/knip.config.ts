import type { KnipConfiguration } from 'knip';

const config: KnipConfiguration = {
  entry: ['scripts/*.ts', 'src/index.tsx', 'lighthouse.config.js'],
  ignoreDependencies: [
    '@hint/*',
    'bun-types',
    'concurrently',
    'hint',
    'wait-on',
  ],
  ignoreIssues: {
    'scripts/create-design-system/models/index.ts': ['exports'],
    'src/components/design-system.tsx': ['exports'],
  },
};

export default config;
