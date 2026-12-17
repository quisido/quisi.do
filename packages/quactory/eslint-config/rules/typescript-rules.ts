import type { RulesConfig } from '@eslint/core';
import stylisticPlugin from '@stylistic/eslint-plugin';
import prettierConfig from 'eslint-config-prettier/flat';
import functionalPlugin from 'eslint-plugin-functional';
import { importX } from 'eslint-plugin-import-x';
import prettierPlugin from 'eslint-plugin-prettier';
import promisePlugin from 'eslint-plugin-promise';
import securityPlugin from 'eslint-plugin-security';
import sonarjsPlugin, {
  configs as sonarjsPluginConfigs,
} from 'eslint-plugin-sonarjs';
import { assert } from '../../assert.js';
import { TYPESCRIPT_ESLINT_PLUGIN } from '../typescript-eslint-plugin.js';
import { ES_X_NO_NONSTANDARD_RULES } from './es-x-no-nonstandard-rules.js';
import { toFixable } from './to-fixable.js';
import { TYPESCRIPT_ESLINT_NO_UNSAFE_RULES } from './typescript-eslint-no-unsafe-rules.js';
import { TYPESCRIPT_ESLINT_STRICT_TYPE_CHECKED_RULES } from './typescript-eslint-strict-type-checked-rules.js';

assert(
  prettierPlugin.rules !== undefined,
  'Expected Prettier plugin to have rules.',
);

assert(
  sonarjsPlugin.rules !== undefined,
  'Expected SonarJS plugin to have rules.',
);

assert(
  TYPESCRIPT_ESLINT_PLUGIN.rules !== undefined,
  'Expected TypeScript ESLint plugin to have rules.',
);

export const TYPESCRIPT_RULES: Readonly<Partial<RulesConfig>> = {
  ...toFixable(functionalPlugin.rules, 'functional'),
  ...toFixable(importX.rules, 'import-x'),
  ...toFixable(prettierPlugin.rules, 'prettier'),
  ...toFixable(promisePlugin.rules, 'promise'),
  ...toFixable(securityPlugin.rules, 'security'),
  ...toFixable(sonarjsPlugin.rules, 'sonarjs'),
  ...toFixable(stylisticPlugin.rules, '@stylistic'),
  ...toFixable(TYPESCRIPT_ESLINT_PLUGIN.rules, '@typescript-eslint'),
  ...ES_X_NO_NONSTANDARD_RULES,
  ...securityPlugin.configs.recommended.rules,
  ...sonarjsPluginConfigs.recommended.rules,
  ...TYPESCRIPT_ESLINT_NO_UNSAFE_RULES,
  ...TYPESCRIPT_ESLINT_STRICT_TYPE_CHECKED_RULES,
  '@typescript-eslint/consistent-type-imports': 'error',
  '@typescript-eslint/no-invalid-this': 'error',
  '@typescript-eslint/no-shadow': 'error',
  '@typescript-eslint/prefer-nullish-coalescing': 'error',
  '@typescript-eslint/prefer-optional-chain': 'error',
  '@typescript-eslint/prefer-readonly': 'error',
  '@typescript-eslint/strict-boolean-expressions': 'error',
  '@typescript-eslint/switch-exhaustiveness-check': 'error',
  eqeqeq: 'error',
  'eslint-comments/no-aggregating-enable': 'error',
  'eslint-comments/no-duplicate-disable': 'error',
  'eslint-comments/no-unlimited-disable': 'error',
  'eslint-comments/no-unused-disable': 'error',
  'eslint-comments/no-unused-enable': 'error',
  'functional/immutable-data': 'error',
  'functional/no-let': 'error',
  'functional/prefer-property-signatures': 'error',
  'functional/readonly-type': 'error',
  'import/first': 'error',
  'import/newline-after-import': 'error',
  'import/no-duplicates': 'error',
  'import-x/avoid-barrel-files': 'error',
  'import-x/avoid-re-export-all': 'error',
  'import-x/default': 'error',
  'import-x/export': 'error',
  'import-x/group-exports': 'error',
  'import-x/named': 'error',
  'import-x/no-absolute-path': 'error',
  'import-x/no-amd': 'error',
  'import-x/no-anonymous-default-export': 'error',
  'import-x/no-commonjs': 'error',
  'import-x/no-cycle': 'error',
  'import-x/no-default-export': 'error',
  'import-x/no-dynamic-require': 'error',
  'import-x/no-extraneous-dependencies': 'error',
  'import-x/no-import-module-exports': 'error',
  'import-x/no-mutable-exports': 'error',
  'import-x/no-named-as-default': 'error',
  'import-x/no-named-as-default-member': 'error',
  'import-x/no-relative-packages': 'error',
  'import-x/no-self-import': 'error',
  'import-x/no-useless-path-segments': 'error',
  'import-x/no-webpack-loader-syntax': 'error',
  'import-x/unambiguous': 'error',
  'no-caller': 'error',
  'no-eval': 'error',
  'no-extend-native': 'error',
  'no-global-assign': 'error',
  'no-implied-eval': 'error',
  'no-nested-ternary': 'error',
  'no-new-func': 'error',
  'no-param-reassign': 'error',
  'no-promise-executor-return': 'error',
  'no-proto': 'error',
  'no-prototype-builtins': 'error',
  'no-script-url': 'error',
  'no-shadow-restricted-names': 'error',
  'no-with': 'error',
  'no-var': 'error',
  'prefer-const': 'error',
  'prettier/prettier': 'error',
  'promise/catch-or-return': 'error',
  'promise/no-return-wrap': 'error',
  'promise/prefer-await-to-callbacks': 'error',
  'promise/prefer-await-to-then': 'error',
  'promise/prefer-catch': 'error',
  'promise/spec-only': 'error',
  'promise/valid-params': 'error',
  'require-unicode-regexp': 'error',
  'security/detect-bidi-characters': 'error',
  'security/detect-buffer-noassert': 'error',
  'security/detect-child-process': 'error',
  'security/detect-disable-mustache-escape': 'error',
  'security/detect-eval-with-expression': 'error',
  'security/detect-invisible-characters': 'error',
  'security/detect-new-buffer': 'error',
  'security/detect-no-csrf-before-method-override': 'error',
  'security/detect-non-literal-fs-filename': 'error',
  'security/detect-non-literal-regexp': 'error',
  'security/detect-non-literal-require': 'error',
  'security/detect-object-injection': 'error',
  'security/detect-possible-timing-attacks': 'error',
  'security/detect-pseudoRandomBytes': 'error',
  'security/detect-unsafe-regex': 'error',
  'simple-import-sort/imports': [
    'error',
    {
      groups: [
        ['^bun:', '^node:'],
        ['^@?\\w', '^\\.\\./\\.\\./', '^\\.\\./', '^\\./'],
        ['^\\u0000'],
      ],
    },
  ],
  'simple-import-sort/exports': 'error',
  'sonarjs/declarations-in-global-scope': 'error',
  'sonarjs/max-union-size': 'off',
  'sonarjs/no-built-in-override': 'error',
  'sonarjs/no-collapsible-if': 'error',
  'sonarjs/no-for-in-iterable': 'error',
  'sonarjs/no-return-type-any': 'error',
  'sonarjs/no-undefined-assignment': 'error',
  'sonarjs/no-variable-usage-before-declaration': 'error',
  'sonarjs/operation-returning-nan': 'error',
  'sonarjs/prefer-immediate-return': 'error',
  'sonarjs/prefer-object-literal': 'error',
  'sonarjs/unicode-aware-regex': 'error',

  // Superceded rules:
  '@stylistic/indent': 'off', // prettier/prettier
  '@typescript-eslint/max-params': 'off', // max-params
  '@typescript-eslint/no-magic-numbers': 'off', // no-magic-numbers
  '@typescript-eslint/no-use-before-define': 'off', // no-use-before-define
  indent: 'off', // prettier/prettier
  'indent-legacy': 'off', // prettier/prettier
  'max-len': 'off', // @stylistic/max-len
  'no-shadow': 'off', // @typescript-eslint/no-shadow

  // Disable rules that conflict with Prettier.
  ...prettierConfig.rules,

  '@stylistic/comma-dangle': ['error', 'always-multiline'],

  // "array" (default) is incompatible with `@stylistic/no-extra-parens`.
  '@typescript-eslint/array-type': ['error', { default: 'array-simple' }],

  '@typescript-eslint/consistent-type-assertions': [
    'error',
    { assertionStyle: 'never' },
  ],

  /**
   * The ESLint rule is incorrect here when it throws "Explicit undefined is
   * unnecessary on an optional parameter." The rule does not allow for
   * `f(x?: X | undefined)` to be called with `f(undefined)`.
   */
  '@typescript-eslint/no-duplicate-type-constituents': [
    'error',
    { ignoreUnions: true },
  ],

  /**
   * Until this rule can be disabled for exports, it is incompatible with
   * `isolatedDeclarations`, e.g. `export const x: string = 'hello';`.
   */
  '@typescript-eslint/no-inferrable-types': 'off',

  '@typescript-eslint/no-unused-vars': [
    'error',
    {
      args: 'all',
      argsIgnorePattern: '^_',
      caughtErrors: 'all',
      caughtErrorsIgnorePattern: '^_',
      ignoreRestSiblings: false,
    },
  ],

  // Allow URLSearchParams and numbers in template expressions.
  '@typescript-eslint/restrict-template-expressions': [
    'error',
    { allow: [{ from: 'lib', name: ['URLSearchParams'] }], allowNumber: true },
  ],

  // Commented out code may be lowercase.
  'capitalized-comments': 'off',

  curly: ['error', 'all'],

  // Exhaustive `switch`es do not require a default case.
  'default-case': 'off',

  /**
   * TypeScript requirement: Property 'X' comes from an index signature, so
   * it must be accessed with ['X'].
   */
  'dot-notation': 'off',

  // This rule is incompatible with numeric TypeScript enums.
  'es-x/no-nonstandard-number-prototype-properties': 'off',

  // This rule is incompatible with string TypeScript enums.
  'es-x/no-nonstandard-string-prototype-properties': 'off',

  'eslint-comments/require-description': ['error', { ignore: [] }],

  'functional/prefer-immutable-types': [
    'error',
    {
      enforcement: 'ReadonlyShallow',
      ignoreClasses: false,
      ignoreInferredTypes: false,
      parameters: {
        enforcement: 'ReadonlyShallow',
        ignoreClasses: false,
        ignoreInferredTypes: false,
      },
      returnTypes: {
        enforcement: 'ReadonlyShallow',
        ignoreClasses: false,
        ignoreInferredTypes: false,
      },
      variables: {
        enforcement: 'ReadonlyShallow',
        ignoreClasses: false,
        ignoreInFunctions: false,
        ignoreInferredTypes: false,
      },
    },
  ],

  /**
   * This rule triggers a bug in `is-immutable-type`. Linted files will be
   * cached at their minimum immutability level, e.g. "This file's types must
   * be at least ReadonlyShallow" will result in the file being cached as
   * ReadonlyShallow and failing any subsequent rules' use of
   * `is-immutable-type` when using the cached file as a dependency.
   */
  'functional/type-declaration-immutability': 'off',

  // Some dependencies are vended as namespaces.
  'import-x/avoid-namespace-import': 'off',

  // `import-x/extensions` throws an error when importing files with `.d.ts`.
  'import-x/extensions': 'off',

  // A dependency's deprecated export may be required.
  'import-x/no-deprecated': 'warn',

  // Some dependencies are vended as namespaces.
  'import-x/no-namespace': 'off',

  'import-x/no-unused-modules': [
    'error',
    {
      ignoreUnusedTypeExports: false,
      missingExports: true,
      suppressMissingFileEnumeratorAPIWarning: true,
      unusedExports: true,
    },
  ],

  /** @see https://eslint.org/docs/latest/rules/no-const-assign#handled_by_typescript */
  'no-const-assign': 'off',

  'no-constant-binary-expression': [
    'error',
    { checkRelationalComparisons: true },
  ],

  // Prefer only enforcing `no-nested-ternary`.
  'no-ternary': 'off',

  /** @see https://eslint.org/docs/latest/rules/no-undef#handled_by_typescript */
  'no-undef': 'off',

  // This is safe due to `no-global-assign` and `no-shadow-restricted-names`.
  'no-undefined': 'off',

  /** @see https://eslint.org/docs/latest/rules/no-unreachable#handled_by_typescript */
  'no-unreachable': 'off',

  'no-use-before-define': [
    'error',
    {
      allowNamedExports: false,
      classes: true,
      enums: true,
      ignoreTypeReferences: true,
      functions: true,
      typedefs: false,
      variables: true,
    },
  ],

  'one-var': ['error', 'never'],

  /**
   * Until this rule can be disabled for exports, it is incompatible with
   * `isolatedDeclarations`, e.g. `export const { property } = object;`.
   */
  'prefer-destructuring': 'off',

  'sonarjs/no-implicit-dependencies': [
    'error',
    {
      whitelist: [
        /**
         * `package.json`'s `imports` prefixed with `#` are erroneously
         * identified as "" by SonarJS.
         */
        '',
        'cloudflare:durable-objects',
        'cloudflare:email',
        'cloudflare:node',
        'cloudflare:pipelines',
        'cloudflare:sockets',
        'cloudflare:test',
        'cloudflare:workers',
        'cloudflare:workflows',
      ],
    },
  ],

  // This rule is incorrect and incompatible with `exactOptionalPropertyTypes`.
  'sonarjs/no-redundant-optional': 'off',

  'use-isnan': ['error', { enforceForIndexOf: true }],
};
