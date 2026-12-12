import type { RuleDefinition, RulesConfig } from '@eslint/core';
import type { ReadonlyDeep } from '../../readonly-deep.js';

type PluginRules = Readonly<Record<string, Readonly<RuleDefinition>>>;

const toRulesConfig = (
  rulesConfig: ReadonlyDeep<RulesConfig>,
  ruleId: string,
): ReadonlyDeep<RulesConfig> => ({
  ...rulesConfig,
  // Auto-fix applies to `warn` without blocking when auto-fix fails.
  [ruleId]: 'warn',
});

export const toFixable = (
  rules: PluginRules,
  prefix?: string,
): ReadonlyDeep<RulesConfig> => {
  const toSet = (
    acc: ReadonlySet<string>,
    [ruleId, { meta: { deprecated = false, fixable } = {} }]: readonly [
      string,
      Readonly<RuleDefinition>,
    ],
  ): ReadonlySet<string> => {
    if (deprecated !== false || fixable === undefined) {
      return acc;
    }

    if (prefix === undefined) {
      return new Set([...acc, ruleId]);
    }

    return new Set([...acc, `${prefix}/${ruleId}`]);
  };

  const fixableRules: ReadonlySet<string> = Object.entries(rules).reduce(
    toSet,
    new Set(),
  );

  return [...fixableRules].reduce(toRulesConfig, {});
};
