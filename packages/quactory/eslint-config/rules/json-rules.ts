import type { RulesConfig } from '@eslint/core';
import jsonPlugin from '@eslint/json';
import { toFixable } from './to-fixable.js';

export const JSON_RULES: Readonly<RulesConfig> = {
  ...toFixable(jsonPlugin.rules, 'json'),
  'logical-assignment-operators': 'off',
  'max-lines-per-function': 'off',
  'json/no-duplicate-keys': 'error',
  'json/no-empty-keys': 'error',
  'json/no-unnormalized-keys': 'error',
  'json/no-unsafe-values': 'error',
  'jsonc/sort-keys': [
    'error',
    'asc',
    {
      allowLineSeparatedGroups: false,
      caseSensitive: true,
      minKeys: 2,
      natural: false,
    },
  ],
  // Superceded rules:
  'json/sort-keys': 'off', // jsonc/sort-keys
};
