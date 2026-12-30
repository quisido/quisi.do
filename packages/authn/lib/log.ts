import { logger } from '@sentry/cloudflare';
import { env } from 'cloudflare:workers';
import { assert } from './assert.js';

const { JWT_ENCRYPTION_SECRET, PATREON_OAUTH_CLIENT_SECRET } = env;

assert(JWT_ENCRYPTION_SECRET !== undefined, 'Expected a JWT encryption secret to be set.');

assert(PATREON_OAUTH_CLIENT_SECRET !== undefined, 'Expected a Patreon OAuth client secret to be set.');

const sanitize = (message: string): string =>
  message
    .replaceAll(JWT_ENCRYPTION_SECRET, '${JWT_ENCRYPTION_SECRET}')
    .replaceAll(PATREON_OAUTH_CLIENT_SECRET, '${PATREON_OAUTH_CLIENT_SECRET}');

const logInfo = (message: string): void => {
  console.log(sanitize(message));
  logger.info(sanitize(message));
};

const logError = (err: Readonly<Error>): void => {
  console.error(sanitize(err.message));
  logger.error(sanitize(err.message));
};

export { logError, logInfo };
