import getBaseHeaders from './base-headers.js';
import { SAME_SITE_POLICY } from './cross-origin-resource-policy.js';
import { ErrorCode } from '#lib/error-code.js';

export default function getWhoAmIResponse(
  origin: Env['ORIGIN'],
  isPreflight: boolean,
): Response {
  return new Response(
    isPreflight ? null : JSON.stringify({ code: ErrorCode.Unauthenticated }),
    {
      headers: {
        ...getBaseHeaders(isPreflight, SAME_SITE_POLICY),
        'access-control-allow-origin': origin,
        'access-control-max-age': '31536000',
        ...(isPreflight
          ? {}
          : {
              'cache-control': 'no-store',
              'content-type': 'application/json',
              vary: '*',
            }),
      },
    },
  );
}
