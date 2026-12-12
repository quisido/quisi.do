import { describe, expect, it } from 'vitest';
import { fetch } from './utils/fetch.js';
import { ErrorCode } from '#lib/error-code.js';
import { StatusCode } from '#lib/status-code.js';

describe('Who Am I?', (): void => {
  it('supports OPTIONS', async (): Promise<void> => {
    const { expectHeaders, expectStatus } = await fetch('/whoami/', {
      method: 'OPTIONS',
    });
    expectStatus(StatusCode.OK);
    expectHeaders({ 'cross-origin-resource-policy': 'same-site' });
  });

  it('identifies unauthenticated users', async (): Promise<void> => {
    const {
      expectContentType,
      expectHeaders,
      expectStatus,
      expectUncacheable,
      response,
    } = await fetch('/whoami/');

    expectStatus(StatusCode.OK);
    expectContentType('application/json');
    expectUncacheable();
    expectHeaders({ 'cross-origin-resource-policy': 'same-site' });

    await expect(response.json()).resolves.toStrictEqual({
      code: ErrorCode.Unauthenticated,
    });
  });
});
