import getBaseHeaders from './base-headers.js';
import { SAME_ORIGIN_POLICY } from './cross-origin-resource-policy.js';
import { StatusCode } from '#lib/status-code.js';

export default function getRootResponse(
  origin: Env['ORIGIN'],
  isPreflight: boolean,
): Response {
  return new Response(null, {
    headers: {
      ...getBaseHeaders(isPreflight, SAME_ORIGIN_POLICY),
      'access-control-allow-origin': origin,
      'access-control-max-age': '31536000',
      ...(isPreflight
        ? {}
        : {
            'cache-control': 'immutable, max-age=31536000, public',
            'content-location': `${origin}/`,
            location: `${origin}/`,
          }),
    },
    status: isPreflight ? StatusCode.OK : StatusCode.SeeOther,
  });
}
