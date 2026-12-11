import type { ConfigObject } from 'eslint/config';
import {
  JSON_CONFIG,
  JSONC_CONFIG,
  HUMAN_TYPESCRIPT_CONFIG,
  TYPESCRIPT_DEFINITION_CONFIG,
} from './eslint-config/index.js';
import { assert } from './assert.js';

assert(
  Array.isArray(JSON_CONFIG.ignores),
  'Expected JSON config ignores to be an array.',
);

assert(
  Array.isArray(JSONC_CONFIG.files),
  'Expected JSONC config files to be an array.',
);

const CONFIG: ReadonlyArray<Readonly<ConfigObject>> = [
  { ...JSON_CONFIG, ignores: [...JSON_CONFIG.ignores, 'tsconfig.build.json'] },
  { ...JSONC_CONFIG, files: [...JSONC_CONFIG.files, 'tsconfig.build.json'] },
  HUMAN_TYPESCRIPT_CONFIG,
  {
    ...TYPESCRIPT_DEFINITION_CONFIG,
    settings: {
      immutability: {
        overrides: [
          {
            to: 'Immutable',
            type: { from: 'lib', name: ['Promise', 'ReadonlyArray', 'RegExp'] },
          },
        ],
      },
    },
  },
  {
    ignores: [
      '**/*.d.ts',
      '!eslint-config/eslint-plugin-no-comments.d.ts',
      '**/*.d.ts.map',
      '**/*.js',
      '**/*.js.map',
    ],
  },
  {
    files: ['eslint-config/index.ts'],
    rules: { 'import-x/avoid-barrel-files': 'off' },
  },
];

export default CONFIG;
