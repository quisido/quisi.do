import { type Handler, type MetricDimensions, MetricName as WorkerMetricName } from '@quisido/worker';
import { PUBLIC } from './constants/metric-dimensions.js';
import { MetricName } from './constants/metric-name.js';
import { WORKER_METRIC_DIMENSION_SPECS } from './constants/worker-metric-dimension-specs.js';
import { hasValidDimensionTypes } from './utils/has-valid-dimension-types.js';
import { isWorkerMetricName } from './utils/is-worker-metric-name.js';
import { mapDimensionsToString } from './utils/map-dimensions-to-string.js';
import { pickDimensions } from './utils/pick-dimensions.js';

const emitPublicly = function (this: Handler, name: string, subdimensions: Readonly<MetricDimensions>): void {
  const subdimensionsStr: string = mapDimensionsToString(subdimensions);
  this.log('-'.repeat(`Public metric: ${name}`.length));
  this.log('Public metric:', name);
  this.log(subdimensionsStr);
  this.writeMetricDataPoint('PUBLIC_DATASET', name, subdimensions);
};

const emitPrivately = function (this: Handler, name: string, subdimensions: Readonly<MetricDimensions>): void {
  const subdimensionsStr: string = mapDimensionsToString(subdimensions);
  this.log('------------------------');
  this.log('Private metric:', name);
  this.log(subdimensionsStr);
  this.writeMetricDataPoint('PRIVATE_DATASET', name, subdimensions);
};

const emitCustomMetric = function (this: Handler, name: string, dimensions: Readonly<MetricDimensions>): void {
  if (!Object.hasOwn(dimensions, PUBLIC)) {
    this.logError(
      new Error('Attempted to emit a metric without explicit accessibility.', { cause: { dimensions, name } }),
    );
    return;
  }

  const { [PUBLIC]: isPublic, ...newDimensions }: Readonly<MetricDimensions> = dimensions;
  if (typeof isPublic !== 'boolean') {
    this.logError(new Error('Attempted to emit a metric with invalid accessibility.', { cause: { dimensions, name } }));
    return;
  }

  if (isPublic) {
    emitPublicly.call(this, name, newDimensions);
  } else {
    emitPrivately.call(this, name, newDimensions);
  }
};

const emitInvalidWorkerMetric = function (this: Handler, name: string, dimensions: Readonly<MetricDimensions>): void {
  emitCustomMetric.call(this, MetricName.InvalidWorkerMetric, { dimensions: JSON.stringify(dimensions), name });
};

const emitFetchMetric = function (
  this: Handler,
  name: string,
  dimensions: Readonly<MetricDimensions>,
  capturedRequired: Readonly<MetricDimensions>,
): void {
  const { endTime, startTime, url } = capturedRequired;
  if (typeof endTime !== 'number' || typeof startTime !== 'number' || typeof url !== 'string') {
    emitInvalidWorkerMetric.call(this, name, dimensions);
    return;
  }

  try {
    const { origin } = new URL(url);
    emitPrivately.call(this, name, { endTime, startTime, url });
    emitPublicly.call(this, name, { endTime, origin, startTime });
  } catch {
    // An unparseable URL means the Fetch metric is invalid; `new URL()` throws.
    emitInvalidWorkerMetric.call(this, name, dimensions);
  }
};

export function handleMetric(this: Handler, name: string, dimensions: Readonly<MetricDimensions>): void {
  if (!isWorkerMetricName(name)) {
    emitCustomMetric.call(this, name, dimensions);
    return;
  }

  const spec = WORKER_METRIC_DIMENSION_SPECS.get(name);
  if (spec === undefined) {
    emitCustomMetric.call(this, name, dimensions);
    return;
  }

  const capturedRequired: Readonly<MetricDimensions> = pickDimensions(dimensions, Object.keys(spec.required));

  if (!hasValidDimensionTypes(dimensions, spec.required)) {
    emitInvalidWorkerMetric.call(this, name, dimensions);
    return;
  }

  if (name === WorkerMetricName.Fetch) {
    emitFetchMetric.call(this, name, dimensions, capturedRequired);
    return;
  }

  if (spec.privateKeys !== undefined) {
    emitPrivately.call(this, name, pickDimensions(capturedRequired, spec.privateKeys));
  }

  if (spec.publicKeys !== undefined) {
    emitPublicly.call(this, name, pickDimensions(capturedRequired, spec.publicKeys));
  }
}
