/// <reference types="@cloudflare/workers-types" />
import { ExportedHandler } from '@quisido/worker';
import { CspFetchHandler } from './csp-fetch-handler.js';
import { handleError } from './handle-error.js';
import { handleLog } from './handle-log.js';
import { handleMetric } from './handle-metric.js';

const exportedHandler: Readonly<ExportedHandler> = new ExportedHandler({
  console,
  fetch,
  FetchHandler: CspFetchHandler,
  onError: handleError,
  onLog: handleLog,
  onMetric: handleMetric,
});

export default exportedHandler;
