import { defineESLintConfig, type ESLintConfig } from 'quisido';

const CONFIG: readonly ESLintConfig[] = defineESLintConfig(
  // Configuration files
  {
    files: ['eslint.config.ts', 'lighthouse.config.ts', 'prettier.config.ts', 'vite.config.ts', 'vitest.config.ts'],
    rules: { 'import-x/no-unused-modules': 'off' },
  },

  // TypeScript
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-unsafe-assignment': 'warn',
      'no-warning-comments': 'warn',
    },
  },

  // TypeScript declaration files
  { files: ['**/*.d.ts'], rules: { 'import-x/no-unused-modules': 'off' } },

  // Test files
  { files: ['**/*.test.ts', 'tests/**'], rules: { 'import-x/no-unused-modules': 'off' } },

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
);

export default CONFIG;
