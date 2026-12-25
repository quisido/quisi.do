import { type MetricDimensions } from '@quisido/worker';

export function hasValidDimensionTypes(
  dimensions: Readonly<MetricDimensions>,
  required: Readonly<Record<string, 'boolean' | 'number' | 'string'>>,
): boolean {
  for (const [key, expectedType] of Object.entries(required)) {
    const { [key]: value } = dimensions;
    if (typeof value !== expectedType) {
      return false;
    }
  }
  return true;
}
