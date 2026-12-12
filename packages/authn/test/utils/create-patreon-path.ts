import { assert, expect } from 'vitest';
import { randomString } from './random-string.js';
import { PATREON_TOKEN_BODY } from './patreon-token-body.js';

interface Options {
  readonly code?: string | undefined;
  readonly returnPath?: string | undefined;
  readonly sessionId?: string | undefined;
}

interface Result {
  readonly code: string;
  readonly cookieHeader: string;
  readonly returnPath: string;
  readonly sessionId: string;
  readonly tokenRequestInit: (init: Readonly<RequestInit>) => void;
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

export function createPatreonPath({
  code = randomString(16, 32),
  returnPath = `/${randomString(16, 32)}/`,
  sessionId = randomString(16, 32),
}: Options): Result {
  return {
    code,
    cookieHeader: `__Secure-Session-ID=${sessionId}`,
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
    url: `/patreon/?code=${encodeURIComponent(code)}&state=${encodeURIComponent(JSON.stringify({ returnPath, sessionId }))}`,
  };
}
