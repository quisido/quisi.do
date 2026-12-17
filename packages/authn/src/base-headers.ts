import { ALLOW_HEADER_VALUE } from './allowed-methods.js';
import { CORS_HEADERS, CREDENTIALS_HEADERS } from './cors-headers.js';
import type { CrossOriginResourcePolicy } from './cross-origin-resource-policy.js';
import { NOSNIFF_HEADERS, SECURITY_HEADERS } from './security-headers.js';

import type { ReadonlyDeep } from '#lib/readonly-deep.js';

export function getBaseHeaders(
  isPreflight: boolean,
  resourcePolicy: CrossOriginResourcePolicy,
): ReadonlyDeep<Record<string, string>> {
  return {
    ...SECURITY_HEADERS,
    ...(isPreflight ? {} : NOSNIFF_HEADERS),
    ...CREDENTIALS_HEADERS,
    ...CORS_HEADERS,
    allow: ALLOW_HEADER_VALUE,
    'cross-origin-resource-policy': resourcePolicy,
  };
}
