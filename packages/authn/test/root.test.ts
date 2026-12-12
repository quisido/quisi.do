import { describe, it } from 'vitest';
import { env } from 'cloudflare:workers';
import { fetch } from './utils/fetch.js';
import { StatusCode } from '#lib/status-code.js';

describe('/', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectHeaders, expectStatus } = await fetch('/', {
      method: 'OPTIONS',
    });

    expectStatus(StatusCode.OK);
    expectHeaders({ 'cross-origin-resource-policy': 'same-origin' });
  });

  it('redirects to the host', async (): Promise<void> => {
    const { expectHeaders, expectNoBody, expectPermanentCache, expectStatus } =
      await fetch('/');

    // A "303 See Other" response code redirects with a GET request.
    expectStatus(StatusCode.SeeOther);
    expectHeaders({
      'content-location': `${env.ORIGIN}/`,
      'cross-origin-resource-policy': 'same-origin',
      location: `${env.ORIGIN}/`,
    });
    expectPermanentCache();
    await expectNoBody();
  });
});
