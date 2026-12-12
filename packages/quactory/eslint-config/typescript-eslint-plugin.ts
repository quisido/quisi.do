import type { Plugin, RuleDefinition } from '@eslint/core';
import typescriptEslintPlugin from '@typescript-eslint/eslint-plugin';
import type { ReadonlyDeep } from '../readonly-deep.js';

type PluginRules = Readonly<Record<string, Readonly<RuleDefinition>>>;
type TypeScriptPluginRule = ReadonlyDeep<
  (typeof typescriptEslintPlugin)['rules'][string]
>;

const reduceTypeScriptRulesToPluginRules = (
  rules: PluginRules,
  [ruleId, rule]: readonly [string, TypeScriptPluginRule],
): PluginRules => {
  // @ts-expect-error: `rule.create` uses the wrong parameters and return type.
  // eslint-disable-next-line functional/immutable-data, security/detect-object-injection -- Not worth fighting.
  rules[ruleId] = rule;

  return rules;
};

export const TYPESCRIPT_ESLINT_PLUGIN: Readonly<Plugin> = {
  ...typescriptEslintPlugin,
  configs: {},
  rules: Object.entries(typescriptEslintPlugin.rules).reduce(
    reduceTypeScriptRulesToPluginRules,
    {},
  ),
};
