import type { IForbiddenRuleType } from 'dependency-cruiser';

export const DEPRECATED: Readonly<IForbiddenRuleType> = {
  name: 'no-deprecated',
  comment:
    'This module uses a version of an NPM package that has been deprecated. Upgrade to a later version of that module or find an alternative. Deprecated modules are a security risk.',
  severity: 'error',
  from: {},
  to: { dependencyTypes: ['deprecated'] },
};
