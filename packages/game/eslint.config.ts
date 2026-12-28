import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  ...DEFAULT_CONFIG,

  // Entry files
  { files: ['tests/setup-file.ts'], rules: { 'import-x/no-unused-modules': 'off' } },

  // TypeScript
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-unsafe-assignment': 'warn',
      'no-warning-comments': 'warn',
    },
  },

  // Test files
  { files: ['tests/**/*.ts'], rules: { 'functional/immutable-data': 'off' } },

  // Game Engine
  {
    files: ['src/modules/game/**/*.ts'],
    ignores: ['src/modules/game/**/*.test.ts'],
    rules: {
      'no-restricted-properties': [
        'error',
        { message: "Use the engine's timestamp.", object: 'Date', property: 'now' },
        { message: "Use the engine's random number generator.", object: 'Math', property: 'random' },
      ],
      'no-restricted-syntax': [
        'error',
        { message: 'Use deterministic engine math.', selector: "BinaryExpression[operator='**']" },
      ],
    },
  },
];

export default CONFIG;
