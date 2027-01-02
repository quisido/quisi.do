import type { CoverageOptions } from 'vitest/node';

type GlobThresholds = Partial<
  Record<string, Pick<Thresholds, 'branches' | 'functions' | 'lines' | 'statements' | MaxThreshold>>
>;
type MaxThreshold = 100;

type Thresholds = Required<CoverageOptions>['thresholds'];

const MAX_COVERAGE_THRESHOLD = 100;

export function defineThresholds(
  thresholds: (Readonly<GlobThresholds> & Readonly<Thresholds>) | Readonly<Thresholds>,
): Readonly<Thresholds> {
  return {
    branches: MAX_COVERAGE_THRESHOLD,
    functions: MAX_COVERAGE_THRESHOLD,
    lines: MAX_COVERAGE_THRESHOLD,
    statements: MAX_COVERAGE_THRESHOLD,
    ...thresholds,
  };
}
