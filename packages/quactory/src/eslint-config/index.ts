import type { LanguageOptions, LinterOptionsConfig, RulesConfig, SettingsConfig } from '@eslint/core';
import * as typescriptEslintParser from '@typescript-eslint/parser';
import type { ConfigObject } from 'eslint/config';
import * as jsoncParser from 'jsonc-eslint-parser';
import type { ReadonlyDeep } from '../types/readonly-deep.js';
import { PLUGINS } from './plugins.js';
import { AGENT_TYPESCRIPT_RULES } from './rules/agent-typescript-rules.js';
import { JSON_RULES } from './rules/json-rules.js';
import { JSONC_RULES } from './rules/jsonc-rules.js';
import { PACKAGE_JSON_RULES } from './rules/package-json-rules.js';
import { REACT_RULES } from './rules/react-rules.js';
import { RULES } from './rules/rules.js';
import { TEST_RULES } from './rules/test-rules.js';
import { TYPESCRIPT_RULES } from './rules/typescript-rules.js';
import { SETTINGS } from './settings.js';
import { TYPESCRIPT_IMPORT_X_RESOLVER_NEXT } from './typescript-import-x-resolver-next.js';

const D_TS_RULES: Readonly<RulesConfig> = {
  'import-x/no-default-export': 'off',
  'import-x/no-unused-modules': 'off',
  'import-x/unambiguous': 'off',
  'init-declarations': 'off',
};

const IGNORES: readonly string[] = [
  '**/_site/',
  '**/.cache/',
  '**/.ruff_cache/',
  '**/.tests/',
  '**/.wrangler/',
  '**/coverage/',
  '**/dist/',
  '**/node_modules/',
  '**/.eslintcache',
  '**/package-lock.json',
  '**/*.tsbuildinfo',
];

const JSONC_JSON_FILES: readonly string[] = [
  '.devcontainer/*.json',
  '.vscode/*.json',
  'opencode.json',
  'tsconfig.json',
];

const JSON_LANGUAGE_OPTIONS: Readonly<LanguageOptions> = { parserOptions: { ecmaFeatures: {} }, sourceType: 'module' };
const JSONC_LANGUAGE_OPTIONS: Readonly<LanguageOptions> = { allowTrailingCommas: true, parser: jsoncParser };

const LINTER_OPTIONS: ReadonlyDeep<LinterOptionsConfig> = {
  reportUnusedDisableDirectives: 'error',
  reportUnusedInlineConfigs: 'error',
};

const TYPESCRIPT_LANGUAGE_OPTIONS: Readonly<LanguageOptions> = {
  ecmaVersion: 'latest',
  globals: {},
  parser: typescriptEslintParser,
  parserOptions: { allowReserved: false, ecmaVersion: 'latest', projectService: true, sourceType: 'module' },
  sourceType: 'module',
};

const AGENT_LINTER_OPTIONS: ReadonlyDeep<LinterOptionsConfig> = { ...LINTER_OPTIONS, noInlineConfig: true };
const TYPESCRIPT_SETTINGS: Readonly<SettingsConfig> = { 'import-x/resolver-next': [TYPESCRIPT_IMPORT_X_RESOLVER_NEXT] };

const CONFIG: ReadonlyArray<Readonly<ConfigObject>> = [
  { ignores: [...IGNORES] },
  { linterOptions: LINTER_OPTIONS, name: 'quactory', plugins: PLUGINS, rules: RULES, settings: SETTINGS },

  // JSON
  {
    files: ['**/*.json'],
    ignores: [...JSONC_JSON_FILES],
    language: 'json/json',
    languageOptions: JSON_LANGUAGE_OPTIONS,
    name: 'quactory/json',
    rules: JSON_RULES,
  },

  // JSON - package.json
  { files: ['**/package.json'], name: 'quactory/package-json', rules: PACKAGE_JSON_RULES },

  // JSONC
  {
    files: ['**/.hintrc', '**/*.jsonc', ...JSONC_JSON_FILES],
    language: 'json/jsonc',
    languageOptions: JSONC_LANGUAGE_OPTIONS,
    name: 'quactory/jsonc',
    rules: JSONC_RULES,
  },

  // TypeScript
  {
    files: ['**/*.cts', '**/*.mts', '**/*.ts', '**/*.tsx'],
    languageOptions: TYPESCRIPT_LANGUAGE_OPTIONS,
    name: 'quactory/ts',
    rules: TYPESCRIPT_RULES,
    settings: TYPESCRIPT_SETTINGS,
  },

  // TypeScript - declaration files
  { files: ['**/*.d.ts', '*.d.ts'], name: 'quactory/d-ts', rules: D_TS_RULES },

  // TypeScript - test files
  { files: ['**/*.{spec,test}.{ts,tsx}'], name: 'quactory/test-ts', rules: TEST_RULES },

  // React
  { files: ['**/*.tsx'], name: 'quactory/react', rules: REACT_RULES },

  // Configuration files
  {
    files: ['.dependency-cruiser.{cjs,js,mjs,ts}', '*.config.{cjs,js,mjs,ts}'],
    name: 'quactory/x-config',
    rules: { 'import-x/no-default-export': 'off' },
  },
];

export { RESTRICTED_PROPERTIES } from './rules/restricted-properties.js';
export { RESTRICTED_SYNTAX } from './rules/restricted-syntax.js';

export default CONFIG;
export {
  AGENT_LINTER_OPTIONS,
  AGENT_TYPESCRIPT_RULES,
  CONFIG,
  D_TS_RULES,
  IGNORES,
  JSON_RULES,
  JSONC_LANGUAGE_OPTIONS,
  JSONC_RULES,
  LINTER_OPTIONS,
  PLUGINS,
  SETTINGS,
  TYPESCRIPT_LANGUAGE_OPTIONS,
  TYPESCRIPT_RULES,
  TYPESCRIPT_SETTINGS,
};
