import { env } from 'cloudflare:workers';
import { describe, it } from 'vitest';
import { expectNoQueries } from './utils/env-spy.js';
import { fetch } from './utils/fetch.js';

import { StatusCode } from '#lib/status-code.js';

describe('/', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectCrossOriginResourcePolicy, expectStatus } = await fetch('/', { method: 'OPTIONS' });

    expectNoQueries();
    expectStatus(StatusCode.OK);
    expectCrossOriginResourcePolicy('same-origin');
  });

  it('redirects to the host', async (): Promise<void> => {
    const { expectCrossOriginResourcePolicy, expectPermanentCache, expectRedirect, expectStatus } = await fetch('/');

    expectNoQueries();
    expectStatus(StatusCode.SeeOther);
    expectCrossOriginResourcePolicy('same-origin');
    expectPermanentCache();
    await expectRedirect(`${env.ORIGIN}/`);
  });
});
