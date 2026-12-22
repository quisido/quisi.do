import type { D1Migration } from 'cloudflare:test';
import type { UserConfig } from 'vite';
import { assertType, describe, it, vi } from 'vitest';
import vitestConfig from '../vitest.config.js';

// eslint-disable-next-line no-restricted-properties, vitest/prefer-import-in-mock -- Importing the Cloudflare Vitest plugin spawns the workerd runtime.
vi.mock('@cloudflare/vitest-plugin', () => ({
  cloudflareTest: (): Readonly<Record<'name', string>> => ({ name: 'mock-cloudflare-vitest-plugin' }),
  readD1Migrations: async (): Promise<ReadonlyArray<Readonly<D1Migration>>> => Promise.resolve([]),
}));

describe('Vitest configuration', (): void => {
  it('should be the correct type', (): void => {
    assertType<UserConfig>(vitestConfig);
  });
});
