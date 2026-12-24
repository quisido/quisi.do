import type { RulesConfig } from '@eslint/core';

// In addition to `jsonc-rules.ts`:
export const VSCODE_MCP_RULES: Readonly<RulesConfig> = {
  // `servers.*.args` arrays keep the order they were authored in:
  'jsonc/sort-array-values': [
    'error',

    // servers.*.args
    { order: [], pathPattern: '^servers\\..+\\.args$' },

    // Everything else
    { order: { natural: true, type: 'asc' }, pathPattern: '.*' },
  ],
};
