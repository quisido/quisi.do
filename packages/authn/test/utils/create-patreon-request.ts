import { assert, expect } from 'vitest';
import { env } from 'cloudflare:workers';
import { StatusCode } from '../../lib/status-code.js';
import { PATREON_TOKEN_BODY } from './patreon-token-body.js';
import type { ExpectedRequest } from './mock-fetch.js';
import { expectPatreonOAuthIdentity } from './expect-patreon-oauth-identity.js';

interface Options {
  readonly accessToken?: string | undefined;
  readonly code?: string | undefined;
  readonly oAuthId?: string | undefined;
  readonly returnPath?: string | undefined;
  readonly sessionId?: string | undefined;
}

interface Result {
  readonly accessToken: string;
  readonly code: string;
  readonly cookieHeader: string;
  readonly expectedIdentityRequest: ExpectedRequest;
  readonly expectedTokenRequest: ExpectedRequest;
  readonly identityRequestInit: Readonly<RequestInit>;
  readonly returnPath: string;
  readonly sessionId: string;
  readonly tokenRequestInit: (init: Readonly<RequestInit>) => void;
  readonly tokenResponseBody: string;
  readonly tokenUrl: string;
  readonly url: string;
}

const PATREON_OAUTH_TOKEN_HEADERS: Readonly<Record<string, string>> = {
  'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
  'user-agent': 'quisido.dev',
};

const sortByKey = (
  [keyA]: readonly [string, string],
  [keyB]: readonly [string, string],
): number => keyA.localeCompare(keyB);

export function createPatreonRequest({
  accessToken = crypto.randomUUID(),
  code = crypto.randomUUID(),
  oAuthId = crypto.randomUUID(),
  returnPath = `/${crypto.randomUUID()}/`,
  sessionId = crypto.randomUUID(),
}: Options = {}): Result {
  const identityRequestInit: Readonly<RequestInit> = {
    headers: {
      authorization: `Bearer ${accessToken}`,
      'user-agent': `quisido.dev ${env.VERSION}`,
    },
    method: 'GET',
  };

  const tokenRequestInit = (init: Readonly<RequestInit>): void => {
    expect(init).toMatchObject({
      headers: PATREON_OAUTH_TOKEN_HEADERS,
      method: 'POST',
    });

    assert(
      typeof init.body === 'string',
      'Expected request body to be a string.',
    );

    expect(
      [...new URLSearchParams(init.body).entries()].toSorted(sortByKey),
    ).toStrictEqual(
      Object.entries({ ...PATREON_TOKEN_BODY, code }).toSorted(sortByKey),
    );
  };

  const tokenResponseBody: string = JSON.stringify({
    access_token: accessToken,
  });

  const tokenUrl = `https://${env.PATREON_OAUTH_HOST}/api/oauth2/token`;

  return {
    accessToken,
    code,
    cookieHeader: `__Secure-Session-ID=${sessionId}`,
    expectedTokenRequest: [
      tokenUrl,
      tokenRequestInit,
      tokenResponseBody,
      { status: StatusCode.OK },
    ],
    expectedIdentityRequest: [
      expectPatreonOAuthIdentity,
      identityRequestInit,
      JSON.stringify({ data: { attributes: {}, id: oAuthId } }),
      { status: StatusCode.OK },
    ],
    identityRequestInit,
    returnPath,
    sessionId,
    tokenRequestInit,
    tokenResponseBody,
    tokenUrl,
    url: `/patreon/?code=${encodeURIComponent(code)}&state=${encodeURIComponent(JSON.stringify({ returnPath, sessionId }))}`,
  };
}
