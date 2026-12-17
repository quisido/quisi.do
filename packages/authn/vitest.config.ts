import { cpus } from 'node:os';

import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin';
import type { UserConfig } from 'vite';
import { defineConfig } from 'vitest/config';
import type { InlineConfig } from 'vitest/node';
import { random } from './lib/random.js';

const CPU_COUNT: number = cpus().length;
const REPORTERS: InlineConfig['reporters'] = [['agent', { summary: false }]];

if (process.env['GITHUB_ACTIONS'] === 'true') {
  REPORTERS.push('github-actions');
}

const CONFIG: Readonly<UserConfig> = defineConfig({
  plugins: [],
  test: {
    /**
     * `clearMocks` is incompatible with `sequence.concurrent`, because it will
     * clear mocks that sibling tests are actively using.
     */
    clearMocks: false,
    coverage: {
      enabled: true,
      exclude: [
        '.ruff_cache/**',
        '.wrangler/**',
        'coverage/**',
        'node_modules/**',
        'worker-configuration.d.ts',
      ],
      include: ['**/*.ts'],
      provider: 'istanbul',
      reporter: ['cobertura', 'html-spa', 'text'],
      skipFull: true,
      thresholds: { '100': true },
    },
    forceRerunTriggers: [
      'config/',
      'lib/',
      'src/',
      'package.json',
      'vitest.config.ts',
      'wrangler.jsonc',
    ],
    hideSkippedTests: true,
    isolate: true,
    logHeapUsage: true,
    maxWorkers: CPU_COUNT,
    /**
     * `mockReset` is incompatible with `sequence.concurrent`, because it will
     * clear and restore mocks that sibling tests are actively using.
     */
    mockReset: false,
    name: 'Authentication',
    projects: [
      {
        extends: true,
        plugins: [
          cloudflareTest({
            miniflare: {
              bindings: {
                /*
                 * Insert randomness into the test environment's variables to
                 * ensure the source does not use hard-coded values.
                 */
                COOKIE_DOMAIN: `cookie.${crypto.randomUUID()}.domain`,
                JWT_AUDIENCE: `https://test.${crypto.randomUUID()}.jwt.${crypto.randomUUID()}.audience`,
                JWT_ISSUER: `https://test.${crypto.randomUUID()}.jwt.${crypto.randomUUID()}.issuer`,
                ORIGIN: `https://test.${crypto.randomUUID()}.origin:${random(1, 9999)}`,
                PATREON_OAUTH_CLIENT_ID: crypto.randomUUID(),
                PATREON_OAUTH_CLIENT_SECRET: `test-${crypto.randomUUID()}-patreon-oauth-client-secret`,
                PATREON_OAUTH_HOST: `patreon.${crypto.randomUUID()}.oauth.${crypto.randomUUID()}.host`,
                PATREON_OAUTH_REDIRECT_URI: `https://localhost:${random(1, 9999)}/patreon/${crypto.randomUUID()}/`,
                TEST_MIGRATIONS: await readD1Migrations('migrations'),
                VERSION: crypto.randomUUID(),
              },
            },
            wrangler: { configPath: './wrangler.jsonc', environment: 'test' },
          }),
        ],
        test: {
          detectAsyncLeaks: true,
          include: ['test/**/*.test.ts'],
          name: 'Cloudflare Worker',
          setupFiles: ['./config/vitest-config/workerd-setup-file.ts'],
        },
      },
      {
        test: {
          environment: 'node',
          include: ['config/**/*.test.ts', '*.test.ts'],
          name: 'Node',
        },
      },
    ],
    reporters: REPORTERS,
    /**
     * `restoreMocks` is incompatible with `sequence.concurrent`, because it
     * will restore mocks that sibling tests are actively using.
     */
    restoreMocks: false,
    sequence: {
      concurrent: true,
      hooks: 'parallel',
      setupFiles: 'parallel',
      shuffle: { files: true, tests: true },
    },
    typecheck: { build: false, enabled: true, only: false },
    unstubEnvs: true,
    unstubGlobals: true,
  },
});

export default CONFIG;
