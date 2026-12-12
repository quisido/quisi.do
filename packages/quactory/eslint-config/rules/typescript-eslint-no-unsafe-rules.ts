import type { RulesConfig } from '@eslint/core';
import tsPlugin from '@typescript-eslint/eslint-plugin';

const isUnsafeRule = (ruleId: string): boolean =>
  ruleId.startsWith('no-unsafe-');

const toRulesConfig = (
  config: Readonly<RulesConfig>,
  ruleId: string,
): Readonly<RulesConfig> => ({
  ...config,
  [`@typescript-eslint/${ruleId}`]: 'error',
});

export const TYPESCRIPT_ESLINT_NO_UNSAFE_RULES: Readonly<RulesConfig> =
  Object.keys(tsPlugin.rules).filter(isUnsafeRule).reduce(toRulesConfig, {});
