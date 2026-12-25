import type { IConfiguration, IViolation } from 'dependency-cruiser';
import DEFAULT_CONFIG, { DO_NOT_FOLLOW_PATHS } from 'quactory/dependency-cruiser';
import knownViolations from './.dependency-cruiser-known-violations.json' with { type: 'json' };

// eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unsafe-type-assertion -- This is the `dependency-cruiser` official format and type.
const KNOWN_VIOLATIONS: readonly IViolation[] = knownViolations as IViolation[];

const CONFIG: Readonly<IConfiguration> = {
  ...DEFAULT_CONFIG,
  options: {
    ...DEFAULT_CONFIG.options,
    doNotFollow: [...DO_NOT_FOLLOW_PATHS, '.tests/'],
    knownViolations: [...KNOWN_VIOLATIONS],
  },
};

export default CONFIG;
