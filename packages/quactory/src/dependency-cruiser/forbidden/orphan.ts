import type { IForbiddenRuleType } from 'dependency-cruiser';

const CONFIGURATION_FILES = '(^|/)[^/]+\\.config\\.(?:cjs|cts|js|json|jsonc|mjs|mts|ts)$';
const DOT_FILES = '(^|/)\\.[^/]+$';
const TYPESCRIPT_CONFIGURATION_FILES = '(^|/)tsconfig\\.json$';
const TYPESCRIPT_DECLARATION_FILES = '\\.d\\.ts$';

export const ORPHAN: Readonly<IForbiddenRuleType> = {
  name: 'no-orphan',
  comment:
    "This is an orphan module. It's likely not used anymore. Either use it or remove it. If this is expected (e.g. configuration files), add an exception for it in your dependency-cruiser configuration.",
  severity: 'error',
  from: {
    orphan: true,
    pathNot: [CONFIGURATION_FILES, DOT_FILES, TYPESCRIPT_CONFIGURATION_FILES, TYPESCRIPT_DECLARATION_FILES],
  },
  to: {},
};
