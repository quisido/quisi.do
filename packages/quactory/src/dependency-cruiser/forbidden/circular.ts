import type { IForbiddenRuleType } from 'dependency-cruiser';

export const CIRCULAR: Readonly<IForbiddenRuleType> = {
  comment:
    'This dependency is part of a circular relationship. Revise your solution, i.e. use dependency inversion, make sure the modules have a single responsibility.',
  from: {},
  name: 'no-circular',
  severity: 'error',
  to: { circular: true },
};
