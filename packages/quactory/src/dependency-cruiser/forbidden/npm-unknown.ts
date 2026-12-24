import type { IForbiddenRuleType } from 'dependency-cruiser';

const BUN_TYPES = '/node_modules/bun-types/index\\.d\\.ts$';

export const NPM_UNKNOWN: Readonly<IForbiddenRuleType> = {
  name: 'no-npm-unknown',
  severity: 'error',
  comment:
    "This module depends on an NPM package that isn't declared as a dependency in your `package.json` file. Your deployed bundle will either fail to find the dependency or cannot guarantee its version.",
  from: {},
  to: { dependencyTypes: ['npm-no-pkg', 'npm-unknown'], pathNot: BUN_TYPES },
};
