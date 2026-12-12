import type { ConfigObject } from 'eslint/config';
import * as jsoncParser from 'jsonc-eslint-parser';
import jsonPlugin from '@eslint/json';
import jsoncPlugin from 'eslint-plugin-jsonc';
import stylisticPlugin from '@stylistic/eslint-plugin';
import { LINTER_OPTIONS } from './linter-options.js';
import { JSON_CONFIG } from './json-config.js';

export const JSONC_CONFIG: Readonly<ConfigObject> = {
  files: [
    '**/*.jsonc',
    '.devcontainer/*.json',
    '.vscode/*.json',
    'tsconfig.json',
  ],
  language: 'json/jsonc',
  name: '@quisido/quactory/jsonc',
  languageOptions: {
    ...jsonPlugin.configs.recommended.plugins,
    allowTrailingCommas: true,
    parser: jsoncParser,
  },
  linterOptions: LINTER_OPTIONS,
  plugins: {
    '@stylistic': stylisticPlugin,
    json: jsonPlugin,
    jsonc: jsoncPlugin,
  },
  rules: {
    ...JSON_CONFIG.rules,
    // Replaced by `jsonc/indent`.
    '@stylistic/indent': 'off',
    'jsonc/comma-dangle': ['error', 'always-multiline'],
    'jsonc/indent': ['error', 2],
    'jsonc/object-curly-newline': ['error', { consistent: true }],
    'jsonc/sort-array-values': [
      'error',
      { order: { type: 'asc' }, pathPattern: '.*' },
    ],
    'no-unused-expressions': 'off',
    'no-unused-vars': 'off',
    strict: 'off',
  },
};
