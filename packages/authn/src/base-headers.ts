import type { ReadonlyDeep } from '#lib/readonly-deep.js';
import { ALLOW_HEADER_VALUE } from './allowed-methods.js';
import { CREDENTIALS_HEADERS, CORS_HEADERS } from './cors-headers.js';
import type { CrossOriginResourcePolicy } from './cross-origin-resource-policy.js';
import SECURITY_HEADERS, { NOSNIFF_HEADERS } from './security-headers.js';

export default function getBaseHeaders(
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
