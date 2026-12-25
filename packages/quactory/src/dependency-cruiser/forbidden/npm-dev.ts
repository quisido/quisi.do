import type { IForbiddenRuleType } from 'dependency-cruiser';

export const NPM_DEV: Readonly<IForbiddenRuleType> = {
  name: 'no-npm-dev',
  severity: 'error',
  comment:
    "This module depends on an npm package from the 'devDependencies' section of your " +
    'package.json. It looks like something that ships to production, though. To prevent problems ' +
    "with npm packages that aren't there on production declare it (only!) in the 'dependencies'" +
    'section of your package.json. If this module is development only - add it to the ' +
    'from.pathNot re of the not-to-dev-dep rule in the dependency-cruiser configuration',
  from: {
    path: '^src',
    pathNot: ['^src/vite-env\\.d\\.ts$', '\\.(?:e2e|spec|test)\\.(?:cjs|cts|js|jsx|mjs|mts|ts|tsx)$'],
  },
  to: {
    dependencyTypes: ['npm-dev'],
    dependencyTypesNot: ['type-only'],
    pathNot: ['node_modules/@cloudflare/workers-types/', 'node_modules/@types/'],
  },
};
