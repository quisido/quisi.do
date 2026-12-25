import type { IConfiguration } from 'dependency-cruiser';
import DEFAULT_CONFIG, { DO_NOT_FOLLOW_PATHS, extend, FORBIDDEN, OPTIONS } from 'quactory/dependency-cruiser';

const CONFIG: IConfiguration = {
  ...DEFAULT_CONFIG,
  forbidden: [...extend(FORBIDDEN, { 'no-npm-dev': { from: { pathNot: '^src/design-systems/core-test/' } } })],
  options: { ...OPTIONS, doNotFollow: { path: [...DO_NOT_FOLLOW_PATHS, '^(?:_site|\\.cache|\\.tests)/'] } },
};

export default CONFIG;
