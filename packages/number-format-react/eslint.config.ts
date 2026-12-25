import * as reactCompilerPlugin from 'eslint-plugin-react-compiler';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from 'eslint-plugin-react-refresh';
import { defineESLintConfig, type ESLintConfig } from 'quisido';

const CONFIG: readonly ESLintConfig[] = defineESLintConfig(
  // Configuration files
  {
    files: ['eslint.config.ts', 'knip.config.ts', 'prettier.config.ts', 'vitest.config.ts'],
    rules: { 'import-x/no-unused-modules': 'off' },
  },

  // Plugins: react-compiler, react-hooks, react-refresh
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {
      'react-compiler': reactCompilerPlugin,
      'react-hooks': { ...reactHooksPlugin, configs: {} },
      'react-refresh': reactRefreshPlugin,
    },
    rules: {
      'react-compiler/react-compiler': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-refresh/only-export-components': 'error',
    },
  },

  // Test files
  { files: ['**/*.test.ts', '**/*.test.tsx'], rules: { 'import-x/no-unused-modules': 'off' } },
);

export default CONFIG;
