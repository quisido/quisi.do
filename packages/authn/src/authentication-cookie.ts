import type { ReadonlyDeep } from '#lib/readonly-deep.js';

const AUTHENTICATION_COOKIE_NAME: string = '__Secure-Authentication-Token';

const COOKIE_MAX_AGE: number = 86_400;

export default function createAuthenticationCookie(
  env: ReadonlyDeep<Env>,
  token: string,
): string {
  return [
    `${AUTHENTICATION_COOKIE_NAME}=${token}`,
    `Domain=${env.COOKIE_DOMAIN}`,
    `Max-Age=${String(COOKIE_MAX_AGE)}`,
    'HttpOnly',
    'Partitioned',
    'Path=/',
    'SameSite=Lax',
    'Secure',
  ].join('; ');
}
