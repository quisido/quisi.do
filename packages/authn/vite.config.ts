import { cloudflare } from '@cloudflare/vite-plugin';
import { sentryCloudflareVitePlugin } from '@sentry/cloudflare/vite';
import type { UserConfig } from 'vite';
import { defineConfig } from 'vite';

const CONFIG: Readonly<UserConfig> = defineConfig({
  plugins: [cloudflare(), sentryCloudflareVitePlugin()],
});

export default CONFIG;
