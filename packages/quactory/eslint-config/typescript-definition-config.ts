import type { ConfigObject } from 'eslint/config';
import { importX } from 'eslint-plugin-import-x';
import prettierPlugin from 'eslint-plugin-prettier';
import { TYPESCRIPT_LANGUAGE_OPTIONS } from './typescript-language-option.js';
import { LINTER_OPTIONS } from './linter-options.js';
import { SHARED_BUILTIN_RULES_CONFIG } from './shared-builtin-rules-config.js';
import { TYPESCRIPT_IMPORT_RESOLVER } from './typescript-import-resolver.js';

export const TYPESCRIPT_DEFINITION_CONFIG: Readonly<ConfigObject> = {
  files: ['**/*.d.ts', '*.d.ts'],
  ignores: ['node_modules/'],
  languageOptions: TYPESCRIPT_LANGUAGE_OPTIONS,
  linterOptions: LINTER_OPTIONS,
  name: '@quisido/quactory/d-ts',
  plugins: { 'import-x': importX, prettier: prettierPlugin },
  rules: {
    ...SHARED_BUILTIN_RULES_CONFIG,
    'import-x/unambiguous': 'off',
    'init-declarations': 'off',
    'prettier/prettier': 'error',
  },
  settings: {
    'import-x/extensions': ['.js', '.json', '.jsonc'],
    'import-x/resolver-next': [TYPESCRIPT_IMPORT_RESOLVER],
  },
};
