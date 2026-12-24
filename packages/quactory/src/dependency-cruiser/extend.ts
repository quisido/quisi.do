import type { IForbiddenRuleType } from 'dependency-cruiser';

interface Override {
  readonly path?: string | string[];
  readonly pathNot?: string | string[];
}

interface Overrides {
  readonly from?: Override | undefined;
  readonly to?: Override | undefined;
}

const merge = (first: string | readonly string[], second: string | readonly string[]): readonly string[] => {
  if (typeof first === 'string') {
    return merge([first], second);
  }
  if (typeof second === 'string') {
    return merge(first, [second]);
  }

  return [...first, ...second];
};

export function extend(
  rules: readonly IForbiddenRuleType[],
  overrides: Readonly<Record<string, Overrides>> = {},
): readonly IForbiddenRuleType[] {
  return rules.map((rule: Readonly<IForbiddenRuleType>): Readonly<IForbiddenRuleType> => {
    if (!('name' in rule) || !Object.hasOwn(overrides, rule.name)) {
      return rule;
    }

    const override: Overrides = overrides[rule.name] ?? {};
    return {
      ...rule,

      // Merge `from` paths with overrides.
      from: {
        ...rule.from,
        path: [...merge(rule.from.path ?? [], override.from?.path ?? [])],
        pathNot: [...merge(rule.from.pathNot ?? [], override.from?.pathNot ?? [])],
      },

      // Merge `to` paths with overrides.
      ...('to' in rule
        ? {
            to: {
              ...rule.to,
              path: [...merge(rule.to.path ?? [], override.to?.path ?? [])],
              pathNot: [...merge(rule.to.pathNot ?? [], override.to?.pathNot ?? [])],
            },
          }
        : {}),
    };
  });
}
