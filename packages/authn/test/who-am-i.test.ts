import { describe, expect, it } from 'vitest';
import { expectNoQueries } from './utils/env-spy.js';
import { fetch } from './utils/fetch.js';

import { ErrorCode } from '#lib/error-code.js';
import { StatusCode } from '#lib/status-code.js';

describe('Who Am I?', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectCrossOriginResourcePolicy, expectStatus } = await fetch('/whoami/', { method: 'OPTIONS' });
    expectNoQueries();
    expectStatus(StatusCode.OK);
    expectCrossOriginResourcePolicy('same-site');
  });

  it('identifies unauthenticated users', async (): Promise<void> => {
    const { expectContentType, expectCrossOriginResourcePolicy, expectStatus, expectUncacheable, response } =
      await fetch('/whoami/');

    expectNoQueries();
    expectStatus(StatusCode.OK);
    expectContentType('application/json');
    expectCrossOriginResourcePolicy('same-site');
    expectUncacheable();

    await expect(response.json()).resolves.toStrictEqual({ code: ErrorCode.Unauthenticated });
  });
});
