import plugin from '@typescript-eslint/eslint-plugin/use-at-your-own-risk/raw-plugin';
import type { ConfigObject, RulesConfig } from '@eslint/core';

const toRecord = (
  rules: Readonly<RulesConfig>,
  config: Readonly<Pick<ConfigObject, 'rules'>>,
): Readonly<RulesConfig> => {
  // eslint-disable-next-line functional/immutable-data -- Not worth fighting.
  Object.assign(rules, config.rules);
  return rules;
};

export const TYPESCRIPT_ESLINT_STRICT_TYPE_CHECKED_RULES: Readonly<RulesConfig> =
  plugin.flatConfigs['flat/strict-type-checked'].reduce<Readonly<RulesConfig>>(
    toRecord,
    {},
  );
