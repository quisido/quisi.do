import type { ConfigObject } from 'eslint/config';
import jsonPlugin from '@eslint/json';
import jsoncPlugin from 'eslint-plugin-jsonc';
import stylisticPlugin from '@stylistic/eslint-plugin';
import { LINTER_OPTIONS } from './linter-options.js';
import { SHARED_BUILTIN_RULES_CONFIG } from './shared-builtin-rules-config.js';
import { toFixable } from './to-fixable.js';

export const JSON_CONFIG: Readonly<ConfigObject> = {
  files: [`**/*.json`],
  ignores: ['.devcontainer/*.json', '.vscode/*.json', 'tsconfig.json'],
  language: 'json/json',
  linterOptions: LINTER_OPTIONS,
  name: '@quisido/quactory/json',
  plugins: {
    ...jsonPlugin.configs.recommended.plugins,
    '@stylistic': stylisticPlugin,
    json: jsonPlugin,
    jsonc: jsoncPlugin,
  },
  rules: {
    ...toFixable(jsonPlugin.rules, 'json'),
    ...SHARED_BUILTIN_RULES_CONFIG,
    '@stylistic/indent': ['error', 2],
    'json/no-duplicate-keys': 'error',
    'json/no-empty-keys': 'error',
    'json/no-unnormalized-keys': 'error',
    'json/no-unsafe-values': 'error',
    // Replaced by `jsonc/sort-keys`.
    'json/sort-keys': 'off',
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
    'max-lines-per-function': 'off',
  },
};
