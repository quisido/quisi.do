import { assert, expect } from 'vitest';
import { env } from 'cloudflare:workers';
import { expectToContainExactly } from './expect-to-contain-exactly.js';

export function expectPatreonOAuthIdentity(input: string): void {
  const url: Readonly<URL> = new URL(input);

  expect(
    url.host,
    'The Patreon OAUth identity host should be the PATREON_OAUTH_HOST environment variable.',
  ).toBe(env.PATREON_OAUTH_HOST);
  expect(
    url.pathname,
    'The Patreon OAuth identity path should be `/api/oauth2/v2/identity`.',
  ).toBe('/api/oauth2/v2/identity');

  const campaignFieldsParam: string | null =
    url.searchParams.get('fields[campaign]');
  assert(
    campaignFieldsParam !== null,
    'The Patreon OAuth identity request should contain a `fields[campaign]` parameter.',
  );

  const campaignFields: readonly string[] = campaignFieldsParam.split(',');
  expectToContainExactly(
    campaignFields,
    ['is_monthly', 'summary'],
    'The Patreon OAuth identity request should contain the correct `fields[campaign]` parameters.',
  );

  const userFieldsParam: string | null = url.searchParams.get('fields[user]');
  assert(
    userFieldsParam !== null,
    'The Patreon OAuth identity request should contain a `fields[user]` parameter.',
  );

  const userFields: readonly string[] = userFieldsParam.split(',');
  expectToContainExactly(
    userFields,
    [
      'about',
      'can_see_nsfw',
      'created',
      'email',
      'first_name',
      'full_name',
      'hide_pledges',
      'image_url',
      'is_email_verified',
      'last_name',
      'like_count',
      'social_connections',
      'thumb_url',
      'url',
      'vanity',
    ],
    'The Patreon OAuth identity request should contain the correct `fields[user]` parameters.',
  );
}
