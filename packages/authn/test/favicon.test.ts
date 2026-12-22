import { describe, expect, it } from 'vitest';
import { expectNoQueries } from './utils/env-spy.js';
import { fetch } from './utils/fetch.js';

import { FAVICON } from '#lib/favicon.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';
import { StatusCode } from '#lib/status-code.js';

const FAVICON_BUFFER: ReadonlyDeep<Buffer> = Buffer.from(FAVICON);

describe('favicon.ico', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectCrossOriginResourcePolicy, expectStatus } = await fetch('/favicon.ico', { method: 'OPTIONS' });

    expectNoQueries();
    expectStatus(StatusCode.OK);
    expectCrossOriginResourcePolicy('same-site');
  });

  it('is a transparent icon', async (): Promise<void> => {
    const { expectContentType, expectCrossOriginResourcePolicy, expectPermanentCache, expectStatus, response } =
      await fetch('/favicon.ico');
    const responseBuffer: ReadonlyDeep<Buffer> = Buffer.from(await response.arrayBuffer());

    expectNoQueries();
    expectStatus(StatusCode.OK);
    expectContentType('image/vnd.microsoft.icon');
    expectCrossOriginResourcePolicy('same-site');
    expectPermanentCache();

    expect(responseBuffer).toEqual(FAVICON_BUFFER);
  });
});
