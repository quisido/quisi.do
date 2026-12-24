import type { IForbiddenRuleType } from 'dependency-cruiser';

export const MORE_THAN_ONE_DEPENDENCY_TYPE: Readonly<IForbiddenRuleType> = {
  name: 'singular-dependency-type',
  comment:
    'This module depends on an NPM package that occurs more than once in your `package.json` file, e.g. in both `devDependencies` and `dependencies`.',
  severity: 'error',
  from: { pathNot: '^\\.\\./' },
  to: { moreThanOneDependencyType: true, dependencyTypesNot: ['type-only'] },
};
