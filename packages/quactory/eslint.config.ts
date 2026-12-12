import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from './eslint-config/index.js';
import { assert } from './assert.js';

const CONFIG: ReadonlyArray<Readonly<ConfigObject>> = [
  // Build artifacts
  {
    ignores: [
      '**/*.d.ts',
      '!eslint-config/eslint-plugin-no-comments.d.ts',
      '**/*.d.ts.map',
      '**/*.js',
      '**/*.js.map',
    ],
  },

  ...DEFAULT_CONFIG.map(
    (config: Readonly<ConfigObject>): Readonly<ConfigObject> => {
      switch (config.language) {
        case 'json/json': {
          assert(
            Array.isArray(config.ignores),
            'Expected JSON config to ignore an array.',
          );

          return {
            ...config,
            ignores: [...config.ignores, 'tsconfig.build.json'],
          };
        }

        case 'json/jsonc': {
          assert(
            Array.isArray(config.files),
            'Expected JSONC config to include a file array.',
          );

          return { ...config, files: [...config.files, 'tsconfig.build.json'] };
        }

        case undefined:
        default:
          return config;
      }
    },
  ),

  // Loosen immutability constraints
  {
    files: ['**/*.ts'],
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

  // ESLint config
  {
    files: ['eslint-config/index.ts'],
    rules: { 'import-x/avoid-barrel-files': 'off' },
  },
];

export default CONFIG;
