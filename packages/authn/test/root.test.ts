import { env } from 'cloudflare:workers';
import { describe, it } from 'vitest';
import { fetch } from './utils/fetch.js';

import { StatusCode } from '#lib/status-code.js';

describe('/', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectCrossOriginResourcePolicy, expectStatus } = await fetch('/', {
      method: 'OPTIONS',
    });

    expectStatus(StatusCode.OK);
    expectCrossOriginResourcePolicy('same-origin');
  });

  it('redirects to the host', async (): Promise<void> => {
    const {
      expectCrossOriginResourcePolicy,
      expectPermanentCache,
      expectRedirect,
      expectStatus,
    } = await fetch('/');

    // A "303 See Other" response code redirects with a GET request.
    expectStatus(StatusCode.SeeOther);
    expectCrossOriginResourcePolicy('same-origin');
    expectPermanentCache();
    await expectRedirect(`${env.ORIGIN}/`);
  });
});
