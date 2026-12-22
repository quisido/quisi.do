import type { RulesConfig } from '@eslint/core';
// eslint-disable-next-line sonarjs/deprecation -- This is the only way to access built-in rules.
import { builtinRules } from 'eslint/use-at-your-own-risk';
import { STYLISTIC_MAX_LEN_OPTIONS } from './options.js';
import { toFixable } from './to-fixable.js';

/**
 * These global rules apply to all files, therefore they must either be a
 * built-in rule or set to "off".
 */

export const RULES: Readonly<RulesConfig> = {
  // eslint-disable-next-line @typescript-eslint/no-deprecated, sonarjs/deprecation -- This is the only way to access built-in rules.
  ...toFixable(Object.fromEntries(builtinRules.entries())),
  '@stylistic/indent': 'off', // prettier/prettier
  '@stylistic/max-len': ['error', STYLISTIC_MAX_LEN_OPTIONS],
  'capitalized-comments': 'off',
  indent: 'off', // prettier/prettier
  'indent-legacy': 'off', // prettier/prettier
  'max-len': 'off', // @stylistic/max-len
  'max-lines': 'error',
  'sort-imports': 'off', // import-x
};
