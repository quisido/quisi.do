import { randomString } from './random-string.js';

interface Options {
  readonly code?: string | undefined;
  readonly returnPath?: string | undefined;
  readonly sessionId?: string | undefined;
}

interface Result {
  readonly code: string;
  readonly returnPath: string;
  readonly sessionId: string;
  readonly url: string;
}

export function createPatreonPath({
  code = randomString(16, 32),
  returnPath = `/${randomString(16, 32)}/`,
  sessionId = randomString(16, 32),
}: Options): Result {
  return {
    code,
    returnPath,
    sessionId,
    url: `/patreon/?code=${encodeURIComponent(code)}&state=${encodeURIComponent(JSON.stringify({ returnPath, sessionId }))}`,
  };
}
