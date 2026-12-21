import { describe, it } from 'vitest';
import { createPatreonRequest } from './utils/create-patreon-request.js';
import { expectNoQueries } from './utils/env-spy.js';
import { expectErrorLog } from './utils/expect-log.js';
import { fetch } from './utils/fetch.js';
import { mockFetch } from './utils/mock-fetch.js';

import { ErrorCode } from '#lib/error-code.js';
import { StatusCode } from '#lib/status-code.js';

describe('Patreon OAuth token error', (): void => {
  it('handles missing error response bodies', async (): Promise<void> => {
    const { cookieHeader, returnPath, tokenRequestInit, tokenUrl, url } = createPatreonRequest();
    mockFetch([tokenUrl, tokenRequestInit, '', { status: StatusCode.BadRequest }]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({ code: ErrorCode.PatreonTokenResponseErrorBodyMissing, status: StatusCode.BadRequest });
    await expectErrorRedirect(ErrorCode.PatreonTokenResponseErrorBodyMissing, returnPath);
  });

  it('handles non-JSON error response bodies', async (): Promise<void> => {
    const { cookieHeader, returnPath, tokenRequestInit, tokenUrl, url } = createPatreonRequest();
    mockFetch([tokenUrl, tokenRequestInit, '{a[', { status: StatusCode.BadRequest }]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({
      code: ErrorCode.PatreonTokenResponseErrorBodyInvalid,
      message: '{a[',
      status: StatusCode.BadRequest,
    });

    await expectErrorRedirect(ErrorCode.PatreonTokenResponseErrorBodyInvalid, returnPath);
  });

  it.each(['123', 'false', 'true', 'null', '[]', '"string"'])(
    'handles non-record error response body %s',
    async (body: string): Promise<void> => {
      const { cookieHeader, returnPath, tokenRequestInit, tokenUrl, url } = createPatreonRequest();
      mockFetch([tokenUrl, tokenRequestInit, body, { status: StatusCode.BadRequest }]);

      const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });

      expectNoQueries();
      expectErrorLog({
        code: ErrorCode.PatreonTokenResponseErrorBodyNonRecord,
        message: body,
        status: StatusCode.BadRequest,
      });

      await expectErrorRedirect(ErrorCode.PatreonTokenResponseErrorBodyNonRecord, returnPath);
    },
  );

  it('handles a missing access token', async (): Promise<void> => {
    const { cookieHeader, returnPath, tokenRequestInit, tokenUrl, url } = createPatreonRequest();
    mockFetch([tokenUrl, tokenRequestInit, '{"something":"else"}', { status: StatusCode.OK }]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({
      code: ErrorCode.PatreonTokenResponseMissing,
      message: '{"something":"else"}',
      status: StatusCode.OK,
    });

    await expectErrorRedirect(ErrorCode.PatreonTokenResponseMissing, returnPath);
  });

  it('handles an empty access token', async (): Promise<void> => {
    const { cookieHeader, returnPath, tokenRequestInit, tokenUrl, url } = createPatreonRequest();
    mockFetch([tokenUrl, tokenRequestInit, '{"access_token":""}', { status: StatusCode.OK }]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({
      code: ErrorCode.PatreonTokenResponseEmpty,
      message: '{"access_token":""}',
      status: StatusCode.OK,
    });

    await expectErrorRedirect(ErrorCode.PatreonTokenResponseEmpty, returnPath);
  });

  it.each(['123', 'false', 'true', 'null', '[]', '{}'])(
    'handles an invalid access token %s',
    async (body: string): Promise<void> => {
      const { cookieHeader, returnPath, tokenRequestInit, tokenUrl, url } = createPatreonRequest();
      mockFetch([tokenUrl, tokenRequestInit, `{"access_token":${body}}`, { status: StatusCode.OK }]);

      const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
      expectNoQueries();
      expectErrorLog({
        code: ErrorCode.PatreonTokenResponseInvalid,
        message: `{"access_token":${body}}`,
        status: StatusCode.OK,
      });

      await expectErrorRedirect(ErrorCode.PatreonTokenResponseInvalid, returnPath);
    },
  );
});
