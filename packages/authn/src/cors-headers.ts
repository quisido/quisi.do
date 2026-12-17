import { ALLOW_HEADER_VALUE } from './allowed-methods.js';

import type { ReadonlyDeep } from '#lib/readonly-deep.js';

const CREDENTIALS_HEADERS = {
  'access-control-allow-credentials': 'true',
} as const;

const CORS_HEADERS: ReadonlyDeep<Record<string, string>> = {
  'access-control-allow-headers': 'Baggage, Sentry-Trace',
  'access-control-allow-methods': ALLOW_HEADER_VALUE,
  'access-control-expose-headers': 'allow',
};

export { CORS_HEADERS, CREDENTIALS_HEADERS };
