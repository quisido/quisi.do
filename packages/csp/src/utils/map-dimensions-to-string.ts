import { type MetricDimensions } from '@quisido/worker';

const mapEntryToString = ([key, value]: readonly [string, boolean | number | string]): string => `${key}=${value}`;

export function mapDimensionsToString(dimensions: Readonly<MetricDimensions>): string {
  return Object.entries(dimensions).map(mapEntryToString).join(', ');
}
