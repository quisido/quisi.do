import { describe, it } from 'vitest';
import { ErrorCode } from '../lib/error-code.js';
import { createPatreonRequest } from './utils/create-patreon-request.js';
import { expectNoQueries } from './utils/env-spy.js';
import { expectErrorLog } from './utils/expect-log.js';
import { expectPatreonOAuthIdentity } from './utils/expect-patreon-oauth-identity.js';
import { fetch } from './utils/fetch.js';
import { mockFetch } from './utils/mock-fetch.js';

import { StatusCode } from '#lib/status-code.js';

describe('Patreon OAuth identity error', (): void => {
  it('handles forbidden', async (): Promise<void> => {
    const testIdentityResponseBody: string = JSON.stringify({
      errors: [
        {
          code: null,
          code_name: 'OAuthClientViewForbidden',
          id: '00000000-0000-0000-0000-000000000000',
          status: '403',
          title: 'You do not have permission to view this OAuth Client.',
          detail:
            'You do not have permission to view OAuth Client with id 0123456789abcdef0123456789abcdef0123456789abcdef.',
        },
      ],
    });

    const { cookieHeader, expectedTokenRequest, identityRequestInit, returnPath, url } = createPatreonRequest();
    mockFetch(expectedTokenRequest, [
      expectPatreonOAuthIdentity,
      identityRequestInit,
      testIdentityResponseBody,
      { status: StatusCode.Forbidden },
    ]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({ code: ErrorCode.PatreonIdentityForbidden, message: testIdentityResponseBody });
    await expectErrorRedirect(ErrorCode.PatreonIdentityForbidden, returnPath);
  });

  it.each([
    StatusCode.BadRequest,
    StatusCode.Unauthorized,
    StatusCode.NotFound,
    StatusCode.MethodNotAllowed,
    StatusCode.NotAcceptable,
    StatusCode.RequestTimeout,
    StatusCode.Conflict,
    StatusCode.Gone,
    StatusCode.PayloadTooLarge,
    StatusCode.URITooLong,
    StatusCode.InternalServerError,
    StatusCode.BadGateway,
    StatusCode.ServiceUnavailable,
    StatusCode.GatewayTimeout,
    StatusCode.LoopDetected,
  ])('handles HTTP %s', async (status: StatusCode): Promise<void> => {
    const testIdentityResponseBody: string = crypto.randomUUID();
    const { cookieHeader, expectedTokenRequest, identityRequestInit, returnPath, url } = createPatreonRequest();
    mockFetch(expectedTokenRequest, [
      expectPatreonOAuthIdentity,
      identityRequestInit,
      testIdentityResponseBody,
      { status },
    ]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({ code: ErrorCode.PatreonIdentityResponseError, message: testIdentityResponseBody, status });
    await expectErrorRedirect(ErrorCode.PatreonIdentityResponseError, returnPath);
  });

  it.each(['', '{a[', 'false', 'true', 'null', '"string"', '123'])(
    'handles invalid response body %s',
    async (body: string): Promise<void> => {
      const { cookieHeader, expectedTokenRequest, identityRequestInit, returnPath, url } = createPatreonRequest();
      mockFetch(expectedTokenRequest, [
        expectPatreonOAuthIdentity,
        identityRequestInit,
        body,
        { status: StatusCode.OK },
      ]);

      const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
      expectNoQueries();
      expectErrorLog({ code: ErrorCode.PatreonIdentityInvalid, message: body });
      await expectErrorRedirect(ErrorCode.PatreonIdentityInvalid, returnPath);
    },
  );

  it.each([{}, { something: 'else' }])(
    'handles missing data %s',
    async (identityResponseBody: unknown): Promise<void> => {
      const identityResponseBodyStr: string = JSON.stringify(identityResponseBody);
      const { cookieHeader, expectedTokenRequest, identityRequestInit, returnPath, url } = createPatreonRequest();
      mockFetch(expectedTokenRequest, [
        expectPatreonOAuthIdentity,
        identityRequestInit,
        identityResponseBodyStr,
        { status: StatusCode.OK },
      ]);

      const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
      expectNoQueries();
      expectErrorLog({ code: ErrorCode.PatreonIdentityDataMissing, message: identityResponseBodyStr });
      await expectErrorRedirect(ErrorCode.PatreonIdentityDataMissing, returnPath);
    },
  );

  it.each([null, false, true, 'string', 1234, []])('handles invalid data %s', async (data: unknown): Promise<void> => {
    const identityResponseBody: string = JSON.stringify({ data });
    const { cookieHeader, expectedTokenRequest, identityRequestInit, returnPath, url } = createPatreonRequest();
    mockFetch(expectedTokenRequest, [
      expectPatreonOAuthIdentity,
      identityRequestInit,
      identityResponseBody,
      { status: StatusCode.OK },
    ]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({ code: ErrorCode.PatreonIdentityDataInvalid, message: identityResponseBody });
    await expectErrorRedirect(ErrorCode.PatreonIdentityDataInvalid, returnPath);
  });

  it('handles missing ID', async (): Promise<void> => {
    const { cookieHeader, expectedTokenRequest, identityRequestInit, returnPath, url } = createPatreonRequest();
    mockFetch(expectedTokenRequest, [
      expectPatreonOAuthIdentity,
      identityRequestInit,
      JSON.stringify({
        data: {
          attributes: {
            email: 'test@email.com',
            first_name: 'First',
            full_name: 'Full Name',
            gender: 'male',
            is_email_verified: true,
          },
        },
      }),
      { status: StatusCode.OK },
    ]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({
      code: ErrorCode.PatreonIdentityIdMissing,
      message: JSON.stringify({
        data: {
          attributes: {
            email: '<REDACTED>',
            first_name: '<REDACTED>',
            full_name: '<REDACTED>',
            gender: '<REDACTED>',
            is_email_verified: true,
          },
        },
      }),
    });
    await expectErrorRedirect(ErrorCode.PatreonIdentityIdMissing, returnPath);
  });

  it('handles empty ID', async (): Promise<void> => {
    const { cookieHeader, expectedTokenRequest, identityRequestInit, returnPath, url } = createPatreonRequest();
    mockFetch(expectedTokenRequest, [
      expectPatreonOAuthIdentity,
      identityRequestInit,
      JSON.stringify({
        data: {
          attributes: {
            email: 'test@email.com',
            first_name: 'First',
            full_name: 'Full Name',
            gender: 'male',
            is_email_verified: true,
          },
          id: '',
        },
      }),
      { status: StatusCode.OK },
    ]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({
      code: ErrorCode.PatreonIdentityIdEmpty,
      message: JSON.stringify({
        data: {
          attributes: {
            email: '<REDACTED>',
            first_name: '<REDACTED>',
            full_name: '<REDACTED>',
            gender: '<REDACTED>',
            is_email_verified: true,
          },
          id: '',
        },
      }),
    });
    await expectErrorRedirect(ErrorCode.PatreonIdentityIdEmpty, returnPath);
  });

  it.each([null, false, true, {}, 1234, []])('handles invalid ID %s', async (id: unknown): Promise<void> => {
    const { cookieHeader, expectedTokenRequest, identityRequestInit, returnPath, url } = createPatreonRequest();
    mockFetch(expectedTokenRequest, [
      expectPatreonOAuthIdentity,
      identityRequestInit,
      JSON.stringify({
        data: {
          attributes: {
            email: 'test@email.com',
            first_name: 'First',
            full_name: 'Full Name',
            gender: 'male',
            is_email_verified: true,
          },
          id,
        },
      }),
      { status: StatusCode.OK },
    ]);

    const { expectErrorRedirect } = await fetch(url, { headers: { Cookie: cookieHeader } });
    expectNoQueries();
    expectErrorLog({
      code: ErrorCode.PatreonIdentityIdInvalid,
      message: JSON.stringify({
        data: {
          attributes: {
            email: '<REDACTED>',
            first_name: '<REDACTED>',
            full_name: '<REDACTED>',
            gender: '<REDACTED>',
            is_email_verified: true,
          },
          id,
        },
      }),
    });
    await expectErrorRedirect(ErrorCode.PatreonIdentityIdInvalid, returnPath);
  });

  /*
   * Starts at:    src/patreon/handle-patreon-fetch-request.ts
   * Continues at: src/patreon/parse-patreon-identity.ts
   */
});
