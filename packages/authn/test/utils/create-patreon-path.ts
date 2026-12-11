import formUrlEncoded from 'form-urlencoded';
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
  readonly tokenRequestInit: RequestInit;
  readonly url: string;
}

const PATREON_OAUTH_TOKEN_HEADERS: Readonly<Record<string, string>> = {
  'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
  'user-agent': 'quisido.dev',
};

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
    tokenRequestInit: {
      body: formUrlEncoded({ ...PATREON_TOKEN_BODY, code }),
      headers: PATREON_OAUTH_TOKEN_HEADERS,
      method: 'POST',
    },
    url: `/patreon/?code=${encodeURIComponent(code)}&state=${encodeURIComponent(JSON.stringify({ returnPath, sessionId }))}`,
  };
}
