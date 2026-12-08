import { assert, describe, expect, it } from 'vitest';
import { env } from 'cloudflare:workers';
import formUrlEncoded from 'form-urlencoded';
import { expectPatreonOAuthIdentity } from './expect-patreon-oauth-identity.js';
import { expectToContainExactly } from './expect-to-contain-exactly.js';
import { fetch } from './index.js';
import { StatusCode } from '#lib/status-code.js';
import random from '#lib/random.js';

const PATREON_OAUTH_TOKEN_BODY: string = formUrlEncoded({
  client_id: env.PATREON_OAUTH_CLIENT_ID,
  client_secret: env.PATREON_OAUTH_CLIENT_SECRET,
  code: 'test-code',
  grant_type: 'authorization_code',
  redirect_uri: env.PATREON_OAUTH_REDIRECT_URI,
});

const PATREON_OAUTH_TOKEN_HEADERS: Readonly<Record<string, string>> = {
  'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
  'user-agent': 'quisido.dev',
};

describe('Patreon OAuth', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectStatus } = await fetch('/patreon/', { method: 'OPTIONS' });
    expectStatus(StatusCode.OK);
  });

  it('succeeds', async (): Promise<void> => {
    const returnPath: number = random(1, 9999);
    const sessionId: number = random(1, 9999);
    const PATH = `/patreon/?code=test-code&state=${encodeURIComponent(JSON.stringify({ returnPath: `/return-path-${returnPath.toString()}/`, sessionId: `test-session-id-${sessionId.toString()}` }))}`;

    const { expectHeaders, expectRedirect, expectUncacheable, response } =
      await fetch(PATH, {
        headers: {
          Cookie: `__Secure-Session-ID=test-session-id-${sessionId.toString()}`,
        },
        expectedRequests: [
          [
            `https://${env.PATREON_OAUTH_HOST}/api/oauth2/token`,
            {
              body: PATREON_OAUTH_TOKEN_BODY,
              headers: PATREON_OAUTH_TOKEN_HEADERS,
              method: 'POST',
            },
            '{"access_token": "test-access-token"}',
            { status: StatusCode.OK },
          ],
          [
            expectPatreonOAuthIdentity,
            {
              headers: {
                authorization: 'Bearer test-access-token',
                'user-agent': 'quisido.dev',
              },
              method: 'GET',
            },
            '{"data": { "attributes": {}, "id": "test-id" }}',
            { status: StatusCode.OK },
          ],
        ],
      });

    expectUncacheable();
    await expectRedirect(`${env.ORIGIN}/return-path-${returnPath.toString()}/`);
    expectHeaders({ 'cross-origin-resource-policy': 'same-origin' });

    const setCookie: string | null = response.headers.get('set-cookie');
    assert(setCookie !== null, 'Expected a `set-cookie` header.');
    const [cookieValue, ...cookieParts]: readonly string[] =
      setCookie.split('; ');

    expect(cookieValue).toMatch(/^__Secure-Authentication-Token=[^;]+$/u);

    expectToContainExactly(
      cookieParts,
      [
        `Domain=${env.COOKIE_DOMAIN}`,
        'Max-Age=86400',
        'HttpOnly',
        'Partitioned',
        'Path=/',
        'SameSite=Lax',
        'Secure',
      ],
      'Expected secure authentication token cookie to contain all required parts.',
    );

    // TODO: Decrypt and validate cookie.
  });
});
