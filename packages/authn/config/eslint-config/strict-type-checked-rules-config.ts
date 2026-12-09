import typescriptRawPlugin from '@typescript-eslint/eslint-plugin/use-at-your-own-risk/raw-plugin';
import type { RulesConfig } from '@eslint/core';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

type TypeScriptRawPlugin = ReadonlyDeep<typeof typescriptRawPlugin>;
type TypeScriptConfig = Exclude<
  TypeScriptRawPlugin['flatConfigs'][keyof TypeScriptRawPlugin['flatConfigs']],
  readonly unknown[]
>;

const toRulesConfig = (
  rules: Readonly<RulesConfig>,
  config: TypeScriptConfig,
): Readonly<RulesConfig> => {
  Object.assign(rules, config.rules);
  return rules;
};

export const STRICT_TYPE_CHECKED_RULES_CONFIG: ReadonlyDeep<RulesConfig> =
  typescriptRawPlugin.flatConfigs['flat/strict-type-checked'].reduce(
    toRulesConfig,
    {},
  );
