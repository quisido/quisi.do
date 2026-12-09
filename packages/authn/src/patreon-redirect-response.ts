import type { ErrorCode } from '#lib/error-code.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';
import { StatusCode } from '#lib/status-code.js';
import createAuthenticationCookie from './authentication-cookie.js';
import getBaseHeaders from './base-headers.js';
import { SAME_ORIGIN_POLICY } from './cross-origin-resource-policy.js';

export interface PatreonRedirectOptions {
  readonly errorCode: ErrorCode | null;
  readonly token?: string;
}

export default function createPatreonRedirectResponse(
  env: ReadonlyDeep<Env>,
  returnPath: string,
  options: ReadonlyDeep<PatreonRedirectOptions>,
): ReadonlyDeep<Response> {
  const { errorCode, token } = options;

  const location: string = `${env.ORIGIN}${returnPath}${
    errorCode === null ? '' : `#authn:error=${String(errorCode)}`
  }`;

  return new Response(null, {
    headers: {
      ...getBaseHeaders(false, SAME_ORIGIN_POLICY),
      'access-control-allow-origin': env.ORIGIN,
      'cache-control': 'no-store',
      'content-location': location,
      location: location,
      ...(token === undefined
        ? {}
        : { 'set-cookie': createAuthenticationCookie(env, token) }),
      vary: '*',
    },
    status: StatusCode.SeeOther,
  });
}
