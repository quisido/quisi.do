/// <reference types="@cloudflare/vitest-plugin/types" />
import type { D1Migration } from '@cloudflare/vitest-plugin';
import { applyD1Migrations } from 'cloudflare:test';
import { env } from 'cloudflare:workers';
import { setup } from 'quactory/vitest-config';
import { vi } from 'vitest';
import { mockFetch } from '../../test/utils/mock-fetch.js';
import { throwy } from '../../test/utils/throwy.js';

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

vi.spyOn(console, 'error').mockImplementation(throwy);
vi.spyOn(console, 'log').mockImplementation(throwy);
vi.spyOn(globalThis, 'fetch').mockImplementation(mockFetch);
