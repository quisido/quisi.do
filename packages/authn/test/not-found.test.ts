import { describe, expect, it } from 'vitest';
import { expectNoQueries } from './utils/env-spy.js';
import { expectInfoLog } from './utils/expect-log.js';
import { fetch } from './utils/fetch.js';

import { StatusCode } from '#lib/status-code.js';

describe('Not Found', (): void => {
  describe.each(['GET', 'OPTIONS'])('%s', (method: string): void => {
    it.each([
      '/wp-admin',
      '/wp-content',
      '/wp-includes',
      '/wp-login.php',
      '/xmlrpc.php',
      '/wp-signup.php',
      '/wp-activate.php',
      '/register.php',
      '/wp-register.php',
    ])('%s', async (pathname: string): Promise<void> => {
      const { expectCrossOriginResourcePolicy, expectStatus, response } = await fetch(pathname, { method });

      expectNoQueries();
      expectInfoLog({ method, pathname, status: StatusCode.NotFound });
      expectStatus(StatusCode.NotFound);
      expectCrossOriginResourcePolicy('same-origin');

      await expect(response.text()).resolves.toBe('Not Found');
    });
  });
});
