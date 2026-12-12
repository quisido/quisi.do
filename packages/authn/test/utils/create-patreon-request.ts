import { assert, expect } from 'vitest';
import { env } from 'cloudflare:workers';
import { PATREON_TOKEN_BODY } from './patreon-token-body.js';

interface Options {
  readonly accessToken?: string | undefined;
  readonly code?: string | undefined;
  readonly returnPath?: string | undefined;
  readonly sessionId?: string | undefined;
}

interface Result {
  readonly accessToken: string;
  readonly code: string;
  readonly cookieHeader: string;
  readonly identityRequestInit: Readonly<RequestInit>;
  readonly returnPath: string;
  readonly sessionId: string;
  readonly tokenRequestInit: (init: Readonly<RequestInit>) => void;
  readonly tokenResponseBody: string;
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
  returnPath = `/${crypto.randomUUID()}/`,
  sessionId = crypto.randomUUID(),
}: Options = {}): Result {
  return {
    accessToken,
    code,
    cookieHeader: `__Secure-Session-ID=${sessionId}`,
    identityRequestInit: {
      headers: {
        authorization: `Bearer ${accessToken}`,
        'user-agent': `quisido.dev ${env.VERSION}`,
      },
      method: 'GET',
    },
    returnPath,
    sessionId,
    tokenRequestInit: (init: Readonly<RequestInit>): void => {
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
    },
    tokenResponseBody: JSON.stringify({ access_token: accessToken }),
    url: `/patreon/?code=${encodeURIComponent(code)}&state=${encodeURIComponent(JSON.stringify({ returnPath, sessionId }))}`,
  };
}
