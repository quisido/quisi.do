import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import type { VitestConfig } from 'quisido';
import { defineVitestConfig } from 'quisido';

const CONFIG: VitestConfig = defineVitestConfig({
  define: {
    'import.meta.env.DD_APPLICATION_ID': JSON.stringify('test-datadog-application-id'),
    'import.meta.env.DD_CLIENT_TOKEN': JSON.stringify('test-datadog-client-token'),
    'import.meta.env.DD_ENV': JSON.stringify('test'),
    'import.meta.env.DD_SERVICE': JSON.stringify('test'),
    'import.meta.env.GOOGLE_ANALYTICS_TRACKING_ID': JSON.stringify('test-google-analytics-tracking-id'),
    'import.meta.env.PATREON_OAUTH_CLIENT_ID': JSON.stringify('test-patreon-oauth-client-id'),
    'import.meta.env.PATREON_OAUTH_REDIRECT_URI': JSON.stringify('https://example.test/oauth/callback'),
    'import.meta.env.POSTHOG_HOST': JSON.stringify('https://posthog.test'),
    'import.meta.env.POSTHOG_KEY': JSON.stringify('test-posthog-key'),
    'import.meta.env.SENTRY_ENVIRONMENT': JSON.stringify('test'),
    'import.meta.env.WHOAMI': JSON.stringify('https://authn.test/whoami/'),
  },
  plugins: [react()],
  test: {
    attachmentsDir: '.tests/vitest/attachments',
    browser: {
      enabled: true,
      headless: true,
      instances: [{ browser: 'chromium', name: 'Chromium' }],
      provider: playwright(),
      screenshotDirectory: '.tests/vitest/screenshots',
      trace: 'off',
      ui: false,
    },
    coverage: { thresholds: { branches: 0, functions: 0, lines: 0, statements: 0 } },
    env: {
      CLARITY_TAG: 'test-clarity-tag',
      VITE_TESTED_DESIGN_SYSTEM: process.env['VITE_TESTED_DESIGN_SYSTEM'] ?? 'template',
    },
    setupFiles: ['./test/cleanup-react-testing-library.ts', './test/expect-to-have-attribute.ts'],
    // Allow more time for slower devices to support browsers.
    testTimeout: 15_000,
  },
});

export default CONFIG;
