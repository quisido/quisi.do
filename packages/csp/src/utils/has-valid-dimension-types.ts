import { type MetricDimensions } from '@quisido/worker';

export default function hasValidDimensionTypes(
  dimensions: MetricDimensions,
  required: Readonly<Record<string, 'boolean' | 'number' | 'string'>>,
): boolean {
  for (const [key, expectedType] of Object.entries(required)) {
    if (typeof dimensions[key] !== expectedType) {
      return false;
    }
  }
  return true;
}
