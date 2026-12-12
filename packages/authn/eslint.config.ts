import type { ConfigObject } from 'eslint/config';
import vitestPlugin from '@vitest/eslint-plugin';
import {
  AGENT_TYPESCRIPT_CONFIG,
  JSON_CONFIG,
  JSONC_CONFIG,
  HUMAN_TYPESCRIPT_CONFIG,
  TYPESCRIPT_DEFINITION_CONFIG,
} from 'quactory/eslint-config';

const CONFIG: ReadonlyArray<Readonly<ConfigObject>> = [
  {
    ignores: [
      '.wrangler/',
      'coverage/',
      'node_modules/',
      'tsconfig.tsb;uildinfo',
      'worker-configuration.d.ts',
    ],
  },

  JSON_CONFIG,
  JSONC_CONFIG,
  { ...AGENT_TYPESCRIPT_CONFIG, files: ['src/**/*.ts', 'src/*.ts'] },
  {
    ...HUMAN_TYPESCRIPT_CONFIG,
    files: [
      'config/**/*.ts',
      'config/*.ts',
      'lib/**/*.ts',
      'lib/*.ts',
      'test/**/*.ts',
      'test/*.ts',
      '*.ts',
    ],
  },
  TYPESCRIPT_DEFINITION_CONFIG,

  // Package-specific rules
  {
    files: ['test/**/*.test.ts'],
    name: '@quisido/authn',
    plugins: { vitest: vitestPlugin },
    rules: {
      'vitest/expect-expect': [
        'error',
        {
          assertFunctionNames: [
            'assert',
            'expect',
            'expectContentType',
            'expectErrorRedirect',
            'expectHeaders',
            'expectNoBody',
            'expectPermanentCache',
            'expectRedirect',
            'expectStatus',
            'expectToContainExactly',
            'expectUncacheable',
          ],
        },
      ],
    },
    settings: { vitest: { typecheck: true } },
  },
];

export default CONFIG;
