import { MetricName as WorkerMetricName } from '@quisido/worker';

const NAMES: ReadonlySet<unknown> = new Set<unknown>(Object.values(WorkerMetricName));

export function isWorkerMetricName(value: unknown): value is WorkerMetricName {
  return NAMES.has(value);
}
