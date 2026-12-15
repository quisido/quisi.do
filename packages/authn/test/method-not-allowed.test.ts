import { describe, it } from 'vitest';
import { fetch } from './utils/fetch.js';
import { expectInfoLog } from './utils/expect-log.js';
import { StatusCode } from '#lib/status-code.js';

describe('Method Not Allowed', (): void => {
  describe.each(['/', '/whoami/', '/favicon.ico', '/robots.txt'])(
    '%s',
    (pathname: string): void => {
      it.each(['DELETE', 'HEAD', 'PATCH', 'POST', 'PUT', 'QUERY', 'TRACE'])(
        'rejects %s',
        async (method: string): Promise<void> => {
          const { expectCrossOriginResourcePolicy, expectStatus } = await fetch(
            pathname,
            { method },
          );

          expectInfoLog({
            method,
            pathname,
            status: StatusCode.MethodNotAllowed,
          });

          expectStatus(StatusCode.MethodNotAllowed);
          expectCrossOriginResourcePolicy('same-origin');
        },
      );
    },
  );
});
