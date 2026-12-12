/// <reference types="@cloudflare/vitest-plugin/types" />
import { applyD1Migrations } from 'cloudflare:test';
import { env } from 'cloudflare:workers';
import { beforeEach, vi } from 'vitest';
import type { D1Migration } from '@cloudflare/vitest-plugin';
import { setup } from 'quactory/vitest-config';
import { mockFetch } from '../../test/utils/mock-fetch.js';

declare global {
  // no-dd-sa:typescript-best-practices/no-namespace
  // eslint-disable-next-line @typescript-eslint/no-namespace -- Necessary for extending.
  namespace Cloudflare {
    interface Env {
      readonly TEST_MIGRATIONS: D1Migration[];
    }
  }
}

await applyD1Migrations(env.AUTHN_DB, env.TEST_MIGRATIONS);
setup();

beforeEach((): void => {
  vi.spyOn(globalThis, 'fetch').mockImplementation(mockFetch);
});
