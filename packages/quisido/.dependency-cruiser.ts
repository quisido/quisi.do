import type { IConfiguration, IForbiddenRuleType } from 'dependency-cruiser';
import DEFAULT_CONFIG, { DO_NOT_FOLLOW_PATHS, FORBIDDEN, OPTIONS } from 'quactory/dependency-cruiser';

const CONFIG: Readonly<IConfiguration> = {
  ...DEFAULT_CONFIG,
  /*
   * Importing peer dependencies flags `no-npm-dev`.
   * Specifying a peer dependency as a dev dependency flags `singular-dependency-type`.
   */
  forbidden: FORBIDDEN.filter(
    ({ name }: Readonly<IForbiddenRuleType>): boolean => name !== 'no-npm-dev' && name !== 'singular-dependency-type',
  ),
  options: { ...OPTIONS, doNotFollow: { path: [...DO_NOT_FOLLOW_PATHS, '^(?:\\.cache|dist|\\.tests)/'] } },
};

export default CONFIG;
