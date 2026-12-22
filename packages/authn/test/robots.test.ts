import { describe, expect, it } from 'vitest';
import { expectNoQueries } from './utils/env-spy.js';
import { fetch } from './utils/fetch.js';

import { StatusCode } from '#lib/status-code.js';

describe('robots.txt', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectCrossOriginResourcePolicy, expectStatus } = await fetch('/robots.txt', { method: 'OPTIONS' });

    expectNoQueries();
    expectStatus(StatusCode.OK);
    expectCrossOriginResourcePolicy('cross-origin');
  });

  it('disallows all user agents', async (): Promise<void> => {
    const { expectContentType, expectCrossOriginResourcePolicy, expectPermanentCache, expectStatus, response } =
      await fetch('/robots.txt');

    expectNoQueries();
    expectStatus(StatusCode.OK);
    expectContentType('text/plain; charset=utf-8');
    expectCrossOriginResourcePolicy('cross-origin');
    expectPermanentCache();

    await expect(response.text()).resolves.toBe('User-agent: *\nDisallow: /\n');
  });
});
