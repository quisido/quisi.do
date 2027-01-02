import { mapMetricDimensionsToDataPoint, type MetricDimensions } from '@quisido/worker';
import { TestExportedHandler, type TestResponse } from '@quisido/worker-test';
import { TestAnalyticsEngineDataset } from 'cloudflare-test-utils';
import { CspFetchHandler } from '../src/csp-fetch-handler.js';
import { handleError } from '../src/handle-error.js';
import { handleLog } from '../src/handle-log.js';
import { handleMetric } from '../src/handle-metric.js';
import { CspTestResponse } from './csp-test-response.js';

interface Options {
  readonly env?: Readonly<Record<string, unknown>> | undefined;
  readonly now?: (() => number) | undefined;
}

export class TestCspExportedHandler extends TestExportedHandler {
  public override readonly mockResponse: (
    input: Readonly<RequestInfo<unknown, CfProperties>>,
    init: Readonly<RequestInit>,
    response: Readonly<Response>,
  ) => void = super.mockResponse.bind(this);

  public override readonly expectNotToHaveWrittenDataPoint: (
    env: string,
    dataPoint: Readonly<AnalyticsEngineDataPoint>,
  ) => void = super.expectNotToHaveWrittenDataPoint.bind(this);

  public override readonly expectToHaveWrittenDataPoint: (
    env: string,
    dataPoint: Readonly<AnalyticsEngineDataPoint>,
  ) => void = super.expectToHaveWrittenDataPoint.bind(this);

  public constructor({ env = {}, now }: Options = {}) {
    super({
      env: {
        PRIVATE_DATASET: new TestAnalyticsEngineDataset(),
        PUBLIC_DATASET: new TestAnalyticsEngineDataset(),
        ...env,
      },
      FetchHandler: CspFetchHandler,
      now,
      onError: handleError,
      onLog: handleLog,
      onMetric: handleMetric,
    });
  }

  public readonly expectNotToHaveEmitPublicMetric = (
    name: string,
    dimensions: Readonly<MetricDimensions> = {},
  ): void => {
    this.expectNotToHaveWrittenDataPoint('PUBLIC_DATASET', {
      ...mapMetricDimensionsToDataPoint(dimensions),
      indexes: [name],
    });
  };

  public readonly expectToHaveEmitPrivateMetric = (name: string, dimensions: Readonly<MetricDimensions> = {}): void => {
    this.expectToHaveWrittenDataPoint('PRIVATE_DATASET', {
      ...mapMetricDimensionsToDataPoint(dimensions),
      indexes: [name],
    });
  };

  public readonly expectToHaveEmitPublicMetric = (name: string, dimensions: Readonly<MetricDimensions> = {}): void => {
    this.expectToHaveWrittenDataPoint('PUBLIC_DATASET', {
      ...mapMetricDimensionsToDataPoint(dimensions),
      indexes: [name],
    });
  };

  public override readonly fetch = async (
    input: string,
    init?: Readonly<RequestInit<IncomingRequestCfProperties>>,
  ): Promise<CspTestResponse> => {
    const testResponse: TestResponse = await super.fetch(input, init);
    return new CspTestResponse(testResponse);
  };
}
