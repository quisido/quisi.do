import { type IConfiguration, type IViolation } from 'dependency-cruiser';
import DEFAULT_CONFIG, { DO_NOT_FOLLOW_PATHS } from 'quactory/dependency-cruiser';
import knownViolations from './.dependency-cruiser-known-violations.json' with { type: 'json' };

const CONFIG: IConfiguration = {
  ...DEFAULT_CONFIG,
  options: {
    ...DEFAULT_CONFIG.options,
    doNotFollow: [...DO_NOT_FOLLOW_PATHS, '.tests/'],
    knownViolations: knownViolations as IViolation[],
  },
};

export default CONFIG;
