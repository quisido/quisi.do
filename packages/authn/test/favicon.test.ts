import { describe, expect, it } from 'vitest';
import { fetch } from './utils/fetch.js';
import { FAVICON } from '#lib/favicon.js';
import { StatusCode } from '#lib/status-code.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

const FAVICON_BUFFER: ReadonlyDeep<Buffer> = Buffer.from(FAVICON);

describe('favicon.ico', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectHeaders, expectStatus } = await fetch('/favicon.ico', {
      method: 'OPTIONS',
    });

    expectStatus(StatusCode.OK);
    expectHeaders({ 'cross-origin-resource-policy': 'same-site' });
  });

  it('is a transparent icon', async (): Promise<void> => {
    const {
      expectContentType,
      expectHeaders,
      expectPermanentCache,
      expectStatus,
      response,
    } = await fetch('/favicon.ico');

    expectContentType('image/vnd.microsoft.icon');
    expectPermanentCache();
    expectStatus(StatusCode.OK);
    expectHeaders({ 'cross-origin-resource-policy': 'same-site' });

    const responseBuffer: ReadonlyDeep<Buffer> = Buffer.from(
      await response.arrayBuffer(),
    );

    expect(responseBuffer).toEqual(FAVICON_BUFFER);
  });
});
