import type { IForbiddenRuleType } from 'dependency-cruiser';

export const COULD_NOT_RESOLVE: Readonly<IForbiddenRuleType> = {
  name: 'should-resolve',
  comment: 'This module has a dependency that cannot be resolved to disk.',
  severity: 'error',
  from: {},
  to: { couldNotResolve: true, pathNot: '^cloudflare:' },
};
