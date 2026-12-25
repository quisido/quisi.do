import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  { ignores: ['.cache/', '.tests/'] },

  ...DEFAULT_CONFIG.map((config: Readonly<ConfigObject>): Readonly<ConfigObject> => {
    switch (config.language) {
      case 'json/json': {
        return { ...config, ignores: [...(config.ignores ?? []), 'tsconfig.build.json'] };
      }

      case 'json/jsonc': {
        return { ...config, files: [...(config.files ?? []), 'tsconfig.build.json'] };
      }

      case undefined:
      default:
        return config;
    }
  }),

  // Entry file
  { files: ['src/index.ts'], rules: { 'import-x/no-default-export': 'off' } },

  // Tests
  {
    files: ['src/**/*.test.ts'],
    rules: {
      // Assertions run through helpers destructured off the test response
      // (e.g. `const { expectStatusCodeToBe } = response`) are invisible to
      // both rules, which only recognize direct calls and `expect(...)`.
      'sonarjs/assertions-in-tests': 'off',
      'vitest/expect-expect': ['error', { assertFunctionNames: ['expect', 'expect*'] }],
    },
  },
];

export default CONFIG;
