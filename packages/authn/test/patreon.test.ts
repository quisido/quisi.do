import { base64url, jwtDecrypt } from 'jose';
import { assert, describe, expect, it } from 'vitest';
import { env } from 'cloudflare:workers';
import { OAuthProvider } from '../lib/oauth-provider.js';
import { expectPatreonOAuthIdentity } from './utils/expect-patreon-oauth-identity.js';
import { expectToContainExactly } from './utils/expect-to-contain-exactly.js';
import { fetch } from './utils/fetch.js';
import { createPatreonPath } from './utils/create-patreon-path.js';
import { randomString } from './utils/random-string.js';
import { StatusCode } from '#lib/status-code.js';

const {
  AUTHN_DB,
  COOKIE_DOMAIN,
  JWT_AUDIENCE,
  JWT_ENCRYPTION_SECRET,
  JWT_ISSUER,
  ORIGIN,
  PATREON_OAUTH_HOST,
} = env;

assert(
  JWT_ENCRYPTION_SECRET !== undefined,
  'Expected a JWT encryption secret.',
);

describe('Patreon OAuth', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectStatus } = await fetch('/patreon/', { method: 'OPTIONS' });
    expectStatus(StatusCode.OK);
  });

  it('succeeds', async (): Promise<void> => {
    const testAccessToken = randomString(16, 32);
    const testOAuthId = 'test-id';
    const testUserId = 1;

    const { cookieHeader, returnPath, tokenRequestInit, url } =
      createPatreonPath({});

    await AUTHN_DB.prepare(
      `
INSERT INTO \`users\` (\`id\`, \`registrationTimestamp\`)
VALUES (?, ?)
`,
    )
      .bind(testUserId, Date.now())
      .run();

    await AUTHN_DB.prepare(
      `
INSERT INTO \`oauth\` (\`userId\`, \`oAuthProvider\`, \`oAuthId\`)
VALUES (?, ?, ?);
`,
    )
      .bind(testUserId, OAuthProvider.Patreon, testOAuthId)
      .run();

    const { expectHeaders, expectRedirect, expectUncacheable, response } =
      await fetch(url, {
        headers: { Cookie: cookieHeader },
        expectedRequests: [
          [
            `https://${PATREON_OAUTH_HOST}/api/oauth2/token`,
            tokenRequestInit,
            JSON.stringify({ access_token: testAccessToken }),
            { status: StatusCode.OK },
          ],
          [
            expectPatreonOAuthIdentity,
            {
              headers: {
                authorization: `Bearer ${testAccessToken}`,
                'user-agent': 'quisido.dev',
              },
              method: 'GET',
            },
            JSON.stringify({ data: { attributes: {}, id: testOAuthId } }),
            { status: StatusCode.OK },
          ],
        ],
      });

    expectUncacheable();
    await expectRedirect(`${ORIGIN}${returnPath}`);
    expectHeaders({ 'cross-origin-resource-policy': 'same-origin' });

    const setCookie: string | null = response.headers.get('set-cookie');
    assert(setCookie !== null, 'Expected a `set-cookie` header.');
    const [cookieValue, ...cookieParts]: readonly string[] =
      setCookie.split('; ');

    assert(cookieValue !== undefined);

    expect(cookieValue).toMatch(/^__Secure-Authentication-Token=[^;]+$/u);

    expectToContainExactly(
      cookieParts,
      [
        `Domain=${COOKIE_DOMAIN}`,
        'Max-Age=86400',
        'HttpOnly',
        'Partitioned',
        'Path=/',
        'SameSite=Lax',
        'Secure',
      ],
      'Expected secure authentication token cookie to contain all required parts.',
    );

    const { payload } = await jwtDecrypt(
      cookieValue.substring(cookieValue.indexOf('=') + 1),
      base64url.decode(JWT_ENCRYPTION_SECRET),
      { audience: JWT_AUDIENCE, issuer: JWT_ISSUER },
    );

    expect(payload).toMatchObject({ sub: testUserId.toString() });
  });
});
