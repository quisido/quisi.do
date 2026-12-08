import { base64url, jwtDecrypt } from 'jose';
import { assert, describe, expect, it } from 'vitest';
import { env } from 'cloudflare:workers';
import formUrlEncoded from 'form-urlencoded';
import { OAuthProvider } from '../lib/oauth-provider.js';
import { expectPatreonOAuthIdentity } from './expect-patreon-oauth-identity.js';
import { expectToContainExactly } from './expect-to-contain-exactly.js';
import { fetch } from './index.js';
import { StatusCode } from '#lib/status-code.js';
import random from '#lib/random.js';

const {
  AUTHN_DB,
  COOKIE_DOMAIN,
  JWT_AUDIENCE,
  JWT_ENCRYPTION_SECRET,
  JWT_ISSUER,
  ORIGIN,
  PATREON_OAUTH_CLIENT_ID,
  PATREON_OAUTH_CLIENT_SECRET,
  PATREON_OAUTH_HOST,
  PATREON_OAUTH_REDIRECT_URI,
} = env;

const PATREON_OAUTH_TOKEN_BODY: string = formUrlEncoded({
  client_id: PATREON_OAUTH_CLIENT_ID,
  client_secret: PATREON_OAUTH_CLIENT_SECRET,
  code: 'test-code',
  grant_type: 'authorization_code',
  redirect_uri: PATREON_OAUTH_REDIRECT_URI,
});

const PATREON_OAUTH_TOKEN_HEADERS: Readonly<Record<string, string>> = {
  'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
  'user-agent': 'quisido.dev',
};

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
    const testOAuthId = 'test-id';
    const testUserId = 1;

    const returnPath: number = random(1, 9999);
    const sessionId: number = random(1, 9999);
    const PATH = `/patreon/?code=test-code&state=${encodeURIComponent(JSON.stringify({ returnPath: `/return-path-${returnPath.toString()}/`, sessionId: `test-session-id-${sessionId.toString()}` }))}`;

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
      await fetch(PATH, {
        headers: {
          Cookie: `__Secure-Session-ID=test-session-id-${sessionId.toString()}`,
        },
        expectedRequests: [
          [
            `https://${PATREON_OAUTH_HOST}/api/oauth2/token`,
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
            JSON.stringify({ data: { attributes: {}, id: testOAuthId } }),
            { status: StatusCode.OK },
          ],
        ],
      });

    expectUncacheable();
    await expectRedirect(`${ORIGIN}/return-path-${returnPath.toString()}/`);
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
