import type { RulesConfig } from '@eslint/core';
import vitestPlugin from '@vitest/eslint-plugin';
import { RESTRICTED_PROPERTIES } from './restricted-properties.js';
import { toFixable } from './to-fixable.js';

export const TEST_RULES: Readonly<RulesConfig> = {
  ...vitestPlugin.configs.recommended.rules,
  ...toFixable(vitestPlugin.rules, 'vitest'),
  'functional/immutable-data': 'off',
  'functional/prefer-immutable-types': 'off',
  'import-x/no-unused-modules': 'off',
  // Consider enabling this rule.
  'max-lines': 'off',
  'no-magic-numbers': 'off',
  'no-restricted-properties': [
    'error',
    ...RESTRICTED_PROPERTIES,
    { object: 'vi', property: 'doMock' },
    { object: 'vi', property: 'mock' },
  ],
  'vitest/no-importing-vitest-globals': 'off',
  'vitest/no-test-return-statement': 'error',
  /**
   * This rule is unnecessary since this package does not import Vitest
   * types globally. It also prevents similarly-named functions, like
   * `assert`, from being imported.
   */
  'vitest/prefer-importing-vitest-globals': 'off',
  'vitest/prefer-lowercase-title': 'off',
  'vitest/prefer-strict-boolean-matchers': 'error',
  'vitest/prefer-to-be-falsy': 'off',
  'vitest/prefer-to-be-truthy': 'off',
  'vitest/require-mock-type-parameters': 'error',
  'vitest/require-to-throw-message': 'error',
};
