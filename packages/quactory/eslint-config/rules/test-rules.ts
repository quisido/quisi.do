import type { RulesConfig } from '@eslint/core';
import vitestPlugin from '@vitest/eslint-plugin';
import { toFixable } from './to-fixable.js';

export const TEST_RULES: Readonly<RulesConfig> = {
  ...vitestPlugin.configs.recommended.rules,
  ...toFixable(vitestPlugin.rules, 'vitest'),
  'functional/immutable-data': 'off',
  'functional/prefer-immutable-types': 'off',
  'vitest/no-importing-vitest-globals': 'off',
  'vitest/no-test-return-statement': 'error',
  'vitest/prefer-lowercase-title': 'off',
  'vitest/require-to-throw-message': 'error',

  /**
   * This rule is unnecessary since this package does not import Vitest
   * types globally. It also prevents similarly-named functions, like
   * `assert`, from being imported.
   */
  'vitest/prefer-importing-vitest-globals': 'off',
};
