import type { RulesConfig } from '@eslint/core';
import { JSON_RULES } from './json-rules.js';

const INDENT_SIZE = 2;

export const JSONC_RULES: Readonly<RulesConfig> = {
  ...JSON_RULES,

  // Superceded rules:
  '@stylistic/indent': 'off', // jsonc/indent
  'jsonc/array-element-newline': 'off', // prettier/prettier

  // Custom rules
  'jsonc/comma-dangle': ['error', 'always-multiline'],
  'jsonc/indent': ['error', INDENT_SIZE],
  'jsonc/object-curly-newline': ['error', { consistent: true, multiline: true }],
  'jsonc/sort-array-values': [
    'error',
    { order: [], pathPattern: 'command' },
    { order: { natural: true, type: 'asc' }, pathPattern: '.*' },
  ],
  'no-unused-expressions': 'off',
  'no-unused-vars': 'off',
  strict: 'off',
};
