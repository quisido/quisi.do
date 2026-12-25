import type { ConfigObject } from 'eslint/config';
import * as reactCompilerPlugin from 'eslint-plugin-react-compiler';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from 'eslint-plugin-react-refresh';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  ...DEFAULT_CONFIG,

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

  // Package entry point: the main component is exposed as the default export
  { files: ['src/index.ts'], rules: { 'import-x/no-default-export': 'off' } },
];

export default CONFIG;
