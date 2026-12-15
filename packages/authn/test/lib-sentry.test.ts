import { describe, expect, it } from 'vitest';
import { env } from 'cloudflare:workers';
import type { CloudflareOptions } from '@sentry/cloudflare';
import instrumentServer from '../src/instrument.server.js';

describe('instrument.server.ts', (): void => {
  it('should import instrumentServer', (): void => {
    const options: Readonly<CloudflareOptions> | undefined =
      instrumentServer(env);

    expect(options).toBeDefined();
  });
});
