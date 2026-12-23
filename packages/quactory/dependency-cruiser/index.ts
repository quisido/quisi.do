import type { IConfiguration, ICruiseOptions, IForbiddenRuleType } from 'dependency-cruiser';
import { CIRCULAR } from './forbidden/circular.js';
import { COULD_NOT_RESOLVE } from './forbidden/could-not-resolve.js';
import { DEPRECATED } from './forbidden/deprecated.js';
import { MORE_THAN_ONE_DEPENDENCY_TYPE } from './forbidden/more-than-one-dependency-type.js';
import { NPM_DEV } from './forbidden/npm-dev.js';
import { NPM_UNKNOWN } from './forbidden/npm-unknown.js';
import { ORPHAN } from './forbidden/orphan.js';
import { TEST } from './forbidden/test.js';

export { extend } from './extend.js';

const DO_NOT_FOLLOW_PATHS: readonly string[] = ['^(?:_site|coverage|node_modules)/', '/node_modules/'];

const FORBIDDEN: readonly IForbiddenRuleType[] = [
  CIRCULAR,
  COULD_NOT_RESOLVE,
  DEPRECATED,
  MORE_THAN_ONE_DEPENDENCY_TYPE,
  NPM_DEV,
  NPM_UNKNOWN,
  ORPHAN,
  TEST,
];

const OPTIONS: Readonly<ICruiseOptions> = {
  doNotFollow: { path: [...DO_NOT_FOLLOW_PATHS] },
  enhancedResolveOptions: {
    conditionNames: ['import', 'require', 'node', 'default', 'types'],
    exportsFields: ['exports'],
    mainFields: ['module', 'main', 'types', 'typings'],
  },
  reporterOptions: {
    archi: { collapsePattern: '^node_modules/(?:@[^/]+/[^/]+|[^/]+)' },
    dot: { collapsePattern: 'node_modules/(?:@[^/]+/[^/]+|[^/]+)' },
    text: { highlightFocused: true },
  },
  skipAnalysisNotInRules: true,
  tsConfig: { fileName: 'tsconfig.json' },
  tsPreCompilationDeps: true,
};

const CONFIG: Readonly<IConfiguration> = { forbidden: [...FORBIDDEN], options: OPTIONS };

export default CONFIG;
export {
  CIRCULAR,
  COULD_NOT_RESOLVE,
  DEPRECATED,
  DO_NOT_FOLLOW_PATHS,
  FORBIDDEN,
  MORE_THAN_ONE_DEPENDENCY_TYPE,
  NPM_DEV,
  NPM_UNKNOWN,
  OPTIONS,
  ORPHAN,
  TEST,
};
