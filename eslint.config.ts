import { defineESLintConfig, type ESLintConfig } from 'quisido';

const CONFIG: readonly ESLintConfig[] = defineESLintConfig(
  {
    files: ['**/*.test.ts', '.github/actions/*/*.mjs', 'scripts/**', 'utils/**'],
    rules: { 'import-x/no-nodejs-modules': 'off' },
  },
  // Tools load these files directly, so the import graph cannot identify their consumers.
  {
    files: [
      '**/*.test.ts',
      '.github/actions/*/*.mjs',
      '*.config.ts',
      '*.d.code-workspace.ts',
      'scripts/*.ts',
      'test/webhint-*.ts',
    ],
    rules: { 'import-x/no-unused-modules': 'off' },
  },
  { ignores: ['packages/**'] },
);

export default CONFIG;
