import { env } from 'cloudflare:workers';
import { assert } from 'vitest';

const {
  PATREON_OAUTH_CLIENT_ID,
  PATREON_OAUTH_CLIENT_SECRET,
  PATREON_OAUTH_REDIRECT_URI,
} = env;

assert(
  PATREON_OAUTH_CLIENT_SECRET !== undefined,
  'Expected a Patreon OAuth client secret.',
);

export const PATREON_TOKEN_BODY: Readonly<
  Record<'client_id' | 'client_secret' | 'grant_type' | 'redirect_uri', string>
> = {
  client_id: PATREON_OAUTH_CLIENT_ID,
  client_secret: PATREON_OAUTH_CLIENT_SECRET,
  grant_type: 'authorization_code',
  redirect_uri: PATREON_OAUTH_REDIRECT_URI,
};
