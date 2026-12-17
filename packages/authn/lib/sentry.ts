import type { CloudflareOptions } from '@sentry/cloudflare';
import { defineCloudflareOptions } from '@sentry/cloudflare';

type OptionsFn = (env: Env) => Readonly<CloudflareOptions> | undefined;

/** @see https://docs.sentry.io/platforms/javascript/configuration/options/#traces-sample-rate */
const OPTIONS: OptionsFn = defineCloudflareOptions(
  (env: Env): Readonly<CloudflareOptions> => ({
    dataCollection: {
      cookies: {
        deny: ['__Secure-Authentication-Token', '__Secure-Session-ID'],
      },
    },
    dsn: 'https://cbf35b377ced590510b13dec4ec3a0d5@o592283.ingest.us.sentry.io/4512484768153600',
    environment: env.ENVIRONMENT_NAME,
    release: env.VERSION,
    tracesSampleRate: 1.0,
  }),
);

export default OPTIONS;
