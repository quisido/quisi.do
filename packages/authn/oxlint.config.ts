import cloudflare from '@cloudflare/oxlint-config';
import type { OxlintConfig } from 'oxlint';
import { defineConfig } from 'oxlint';

const CONFIG: Readonly<OxlintConfig> = defineConfig({
  env: cloudflare.env,
  extends: [cloudflare],
  ignorePatterns: [
    ...cloudflare.ignorePatterns,
    '.ruff_cache/',
    '.wrangler/',
    'coverage/',
    'node_modules/',
    'worker-configuration.d.ts',
  ],
});

export default CONFIG;
