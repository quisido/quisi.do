import { describe, it } from 'vitest';
import { env } from 'cloudflare:workers';
import formUrlEncoded from 'form-urlencoded';
import { fetch } from './utils/fetch.js';
import type { FetchOptions } from './utils/fetch.js';
import { ErrorCode } from '#lib/error-code.js';
import { StatusCode } from '#lib/status-code.js';

const FETCH_OPTIONS: Readonly<FetchOptions> = {
  headers: { Cookie: '__Secure-Session-ID=test-session-id' },
};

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

describe('Patreon OAuth token error', (): void => {
  it('handles missing error response bodies', async (): Promise<void> => {
    const { expectErrorRedirect } = await fetch(
      `/patreon/?code=test-code&state=${encodeURIComponent(JSON.stringify({ returnPath: '/return-path/', sessionId: 'test-session-id' }))}`,
      {
        ...FETCH_OPTIONS,
        expectedRequests: [
          [
            `https://${env.PATREON_OAUTH_HOST}/api/oauth2/token`,
            {
              body: PATREON_OAUTH_TOKEN_BODY,
              headers: PATREON_OAUTH_TOKEN_HEADERS,
              method: 'POST',
            },
            null,
            { status: StatusCode.BadRequest },
          ],
        ],
      },
    );
    await expectErrorRedirect(
      ErrorCode.PatreonTokenResponseErrorBodyMissing,
      '/return-path/',
    );
  });

  it('handles non-JSON error response bodies', async (): Promise<void> => {
    const { expectErrorRedirect } = await fetch(
      `/patreon/?code=test-code&state=${encodeURIComponent(JSON.stringify({ returnPath: '/return-path/', sessionId: 'test-session-id' }))}`,
      {
        ...FETCH_OPTIONS,
        expectedRequests: [
          [
            `https://${env.PATREON_OAUTH_HOST}/api/oauth2/token`,
            {
              body: PATREON_OAUTH_TOKEN_BODY,
              headers: PATREON_OAUTH_TOKEN_HEADERS,
              method: 'POST',
            },
            '{a[',
            { status: StatusCode.BadRequest },
          ],
        ],
      },
    );
    await expectErrorRedirect(
      ErrorCode.PatreonTokenResponseErrorBodyInvalid,
      '/return-path/',
    );
  });

  it.each(['123', 'false', 'true', 'null', '[]', '"string"'])(
    'handles non-record error response body %s',
    async (body: string): Promise<void> => {
      const { expectErrorRedirect } = await fetch(
        `/patreon/?code=test-code&state=${encodeURIComponent(JSON.stringify({ returnPath: '/return-path/', sessionId: 'test-session-id' }))}`,
        {
          ...FETCH_OPTIONS,
          expectedRequests: [
            [
              `https://${env.PATREON_OAUTH_HOST}/api/oauth2/token`,
              {
                body: PATREON_OAUTH_TOKEN_BODY,
                headers: PATREON_OAUTH_TOKEN_HEADERS,
                method: 'POST',
              },
              body,
              { status: StatusCode.BadRequest },
            ],
          ],
        },
      );
      await expectErrorRedirect(
        ErrorCode.PatreonTokenResponseErrorBodyNonRecord,
        '/return-path/',
      );
    },
  );
});
