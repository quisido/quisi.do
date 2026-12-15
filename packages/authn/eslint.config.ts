import type { ConfigObject } from 'eslint/config';
import {
  AGENT_LINTER_OPTIONS,
  AGENT_TYPESCRIPT_RULES,
  CONFIG as DEFAULT_CONFIG,
  SETTINGS,
} from 'quactory/eslint-config';
import { FETCH_TEST_UTILS } from './config/eslint-config/fetch-test-utils.js';

const CONFIG: ReadonlyArray<Readonly<ConfigObject>> = [
  { ignores: ['tsconfig.tsbuildinfo', 'worker-configuration.d.ts'] },

  ...DEFAULT_CONFIG,

  // Bust `is-immutable-type`'s stale cache.
  {
    files: ['lib/readonly-deep.ts'],
    rules: {
      'functional/type-declaration-immutability': [
        'error',
        {
          rules: [
            {
              identifiers: '.+',
              immutability: 'Immutable',
              comparator: 'AtLeast',
            },
          ],
        },
      ],
    },
  },

  {
    settings: {
      immutability: {
        overrides: [
          ...SETTINGS.immutability.overrides,

          {
            to: 'ReadonlyDeep',
            type: {
              from: 'file',
              path: './lib/readonly-deep.ts',
              pattern: /^ReadonlyDeep<.+>$/su,
            },
          },

          // file
          {
            to: 'Immutable',
            type: {
              from: 'file',
              name: [
                'Cloudflare.Env',
                'D1Meta',
                'D1PreparedStatement',
                'D1Response',
                'D1Result',
                'Env',
                'Response',
              ],
              path: './worker-configuration.d.ts',
            },
          },
          {
            to: 'Immutable',
            type: {
              from: 'file',
              path: './worker-configuration.d.ts',
              pattern: /^D1Result<.+>$/su,
            },
          },

          // lib
          {
            to: 'Immutable',
            type: {
              from: 'lib',
              name: [
                'Promise',
                'ReadonlyArray',
                'ReadonlyMap',
                'ReadonlySet',
                'Response',
              ],
            },
          },
        ],
      },
    },
  },

  // Agent-owned files
  {
    files: ['src/**/*.ts', 'src/*.ts'],
    linterOptions: AGENT_LINTER_OPTIONS,
    rules: {
      ...AGENT_TYPESCRIPT_RULES,
      'import-x/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              except: ['./lib/', './src/'],
              from: '.',
              message: 'You may only import files from `#lib/` and `src/`.',
              target: './src/',
            },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        {
          checkGlobalObject: true,
          globals: [
            'crypto',
            {
              message:
                'Import `{ logError, logInfo }` from `#lib/log.js` instead.',
              name: 'console',
            },
            {
              message: 'Import `fetch` from `#lib/fetch.js` instead.',
              name: 'fetch',
            },
          ],
        },
      ],
    },
  },

  // Tests
  {
    files: ['test/**/*.test.ts'],
    rules: {
      'vitest/expect-expect': [
        'error',
        {
          assertFunctionNames: [
            ...FETCH_TEST_UTILS,
            'assert',
            'expect',
            'expectToContainExactly',
          ],
        },
      ],
    },
  },

  { files: ['src/index.ts'], rules: { 'import-x/no-default-export': 'off' } },

  {
    files: ['lib/sentry.ts', 'src/instrument.server.ts'],
    rules: { 'import-x/no-default-export': 'off' },
  },

  {
    files: [
      'test/**/*.ts',
      'oxlint.config.ts',
      'prettier.config.ts',
      'vite.config.ts',
      'vitest.config.ts',
    ],
    rules: {
      'functional/immutable-data': 'off',
      'functional/prefer-immutable-types': 'off',
    },
  },
];

export default CONFIG;
