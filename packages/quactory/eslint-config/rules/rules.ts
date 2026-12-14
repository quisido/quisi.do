import prettierConfig from 'eslint-config-prettier/flat';
import type { RulesConfig } from '@eslint/core';
// eslint-disable-next-line sonarjs/deprecation -- This is the only way to access built-in rules.
import { builtinRules } from 'eslint/use-at-your-own-risk';
import { toFixable } from './to-fixable.js';

/**
 * These global rules apply to all files, therefore they must either be a
 * built-in rule or set to "off".
 */

const STYLISTIC_MAX_LEN_OPTIONS = {
  code: 80,
  ignoreComments: false,
  ignorePattern:
    '^\\s*\\/\\/ (?:@ts-expect-error|eslint-disable-next-line (?:@[\\d\\w][-\\d\\w]*\\/)?[\\d\\w][-\\d\\w]*)[^-\\d\\w]',
  ignoreRegExpLiterals: true,
  ignoreStrings: true,
  ignoreTrailingComments: false,
  ignoreUrls: true,
  ignoreTemplateLiterals: true,
  tabWidth: 2,
} as const;

export const RULES: Readonly<RulesConfig> = {
  // eslint-disable-next-line @typescript-eslint/no-deprecated, sonarjs/deprecation -- This is the only way to access built-in rules.
  ...toFixable(Object.fromEntries(builtinRules.entries())),
  '@stylistic/max-len': ['error', STYLISTIC_MAX_LEN_OPTIONS],

  // Superceded rules:
  '@stylistic/indent': 'off', // prettier/prettier
  indent: 'off', // prettier/prettier
  'indent-legacy': 'off', // prettier/prettier
  'max-len': 'off', // @stylistic/max-len
  'sort-imports': 'off', // import-x

  // Commented out code may be lowercase.
  'capitalized-comments': 'off',

  // Disable rules that conflict with Prettier.
  ...prettierConfig.rules,
};
