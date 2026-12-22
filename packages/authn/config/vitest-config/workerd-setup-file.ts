/// <reference types="@cloudflare/vitest-plugin/types" />
import type { D1Migration } from '@cloudflare/vitest-plugin';
import { applyD1Migrations } from 'cloudflare:test';
import { env } from 'cloudflare:workers';
import { setup } from 'quactory/vitest-config';
import { beforeEach, vi } from 'vitest';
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

beforeEach((): void => {
  vi.spyOn(console, 'error').mockImplementation(throwy);
  vi.spyOn(console, 'log').mockImplementation(throwy);
  vi.spyOn(globalThis, 'fetch').mockImplementation(throwy);
});

// Disable D1Database methods that do not surface `meta`.
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- Object.getPrototypeOf returns `any`.
const d1DatabasePrototype: D1Database = Object.getPrototypeOf(env.AUTHN_DB);
vi.spyOn(d1DatabasePrototype, 'exec').mockImplementation(throwy);

// Disable D1PreparedStatement methods that do not surface `meta`.
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- Object.getPrototypeOf returns `any`.
const d1PreparedStatementPrototype: D1PreparedStatement = Object.getPrototypeOf(env.AUTHN_DB.prepare('SELECT 1'));
vi.spyOn(d1PreparedStatementPrototype, 'first').mockImplementation(throwy);
vi.spyOn(d1PreparedStatementPrototype, 'raw').mockImplementation(throwy);
