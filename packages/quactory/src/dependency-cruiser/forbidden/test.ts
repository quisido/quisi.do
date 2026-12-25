import type { IForbiddenRuleType } from 'dependency-cruiser';

export const TEST: Readonly<IForbiddenRuleType> = {
  name: 'no-test',
  comment:
    'This module depends on a test file. Test files should only test code. If it contains useful exports, refactor them into a separate file.',
  severity: 'error',
  from: {},
  to: { path: '\\.(?:e2e|spec|test)\\.(?:cjs|cts|js|jsx|mjs|mts|ts|tsx)$' },
};
