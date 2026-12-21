import { env } from 'cloudflare:workers';
import { describe, it } from 'vitest';
import { createUser } from '../lib/create-user.js';
import { Gender } from '../lib/gender.js';
import { OAuthProvider } from '../lib/oauth-provider.js';
import { createPatreonRequest } from './utils/create-patreon-request.js';
import { expectNoQueries, expectQueryCountToBe, expectQueryMetaToBe } from './utils/env-spy.js';
import { expectStringMatching } from './utils/expect-string-matching.js';
import { fetch } from './utils/fetch.js';
import { mockFetch } from './utils/mock-fetch.js';

import { StatusCode } from '#lib/status-code.js';

const { ORIGIN } = env;

describe('Patreon OAuth', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectStatus } = await fetch('/patreon/', { method: 'OPTIONS' });
    expectStatus(StatusCode.OK);
    expectNoQueries();
  });

  it('handles new users', async (): Promise<void> => {
    const { cookieHeader, expectedIdentityRequest, expectedTokenRequest, returnPath, url } = createPatreonRequest();

    mockFetch(expectedTokenRequest, expectedIdentityRequest);
    const { expectAuthCookie, expectCrossOriginResourcePolicy, expectRedirect, expectUncacheable } = await fetch(url, {
      headers: { Cookie: cookieHeader },
    });

    expectCrossOriginResourcePolicy('same-origin');
    expectUncacheable();
    await expectAuthCookie(expectStringMatching(/^\d+$/u));
    await expectRedirect(`${ORIGIN}${returnPath}`);
    expectQueryCountToBe(3);
    await expectQueryMetaToBe({ changed_db: true, changes: 2, rows_read: 2, rows_written: 5 });
  });

  it('handles existing users', async (): Promise<void> => {
    const testOAuthId = crypto.randomUUID();
    const testUserId: number = await createUser({
      email: 'test@email.com',
      gender: Gender.Unknown,
      oAuthId: testOAuthId,
      oAuthProvider: OAuthProvider.Patreon,
    });

    const { cookieHeader, expectedIdentityRequest, expectedTokenRequest, returnPath, url } = createPatreonRequest({
      oAuthId: testOAuthId,
    });

    mockFetch(expectedTokenRequest, expectedIdentityRequest);
    const { expectAuthCookie, expectCrossOriginResourcePolicy, expectRedirect, expectUncacheable } = await fetch(url, {
      headers: { Cookie: cookieHeader },
    });

    expectCrossOriginResourcePolicy('same-origin');
    expectUncacheable();
    await expectAuthCookie(testUserId);
    await expectRedirect(`${ORIGIN}${returnPath}`);
    expectQueryCountToBe(3);
    await expectQueryMetaToBe({ changed_db: true, changes: 4, rows_read: 5, rows_written: 14 });
  });
});
