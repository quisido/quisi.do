import { type MetricDimensions } from '@quisido/worker';

export function pickDimensions(
  dimensions: Readonly<MetricDimensions>,
  keys: readonly string[],
): Readonly<MetricDimensions> {
  const entries: ReadonlyArray<readonly [string, boolean | number | string]> = keys.flatMap(
    (key): ReadonlyArray<readonly [string, boolean | number | string]> => {
      const { [key]: value } = dimensions;
      return typeof value === 'undefined' ? [] : [[key, value]];
    },
  );
  return Object.fromEntries(entries);
}
