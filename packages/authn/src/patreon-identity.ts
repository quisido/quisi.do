import { isObjectRecord } from './is-object-record.js';
import { getPatreonUserAgent } from './patreon-user-agent.js';
import { assert } from '#lib/assert.js';
import { fetch } from '#lib/fetch.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

const PATREON_CAMPAIGN_FIELDS: string = ['summary', 'is_monthly'].join(',');

const PATREON_USER_FIELDS: string = [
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
].join(',');

function getPatreonIdentityUrl(env: ReadonlyDeep<Env>): string {
  const search: string = [
    `fields%5Bcampaign%5D=${PATREON_CAMPAIGN_FIELDS}`,
    `fields%5Buser%5D=${PATREON_USER_FIELDS}`,
  ].join('&');

  return `https://${env.PATREON_OAUTH_HOST}/api/oauth2/v2/identity?${search}`;
}

function parsePatreonIdentityId(body: string): string {
  const json: unknown = JSON.parse(body);
  assert(isObjectRecord(json), 'Expected a Patreon identity JSON record.');

  const { data } = json;
  assert(
    isObjectRecord(data),
    'Expected Patreon identity data to be a record.',
  );

  const { id } = data;
  assert(typeof id === 'string', 'Expected a Patreon identity ID string.');

  return id;
}

export async function getPatreonIdentityId(
  env: ReadonlyDeep<Env>,
  accessToken: string,
): Promise<string> {
  const response: ReadonlyDeep<Response> = await fetch(
    getPatreonIdentityUrl(env),
    {
      headers: {
        authorization: `Bearer ${accessToken}`,
        'user-agent': getPatreonUserAgent(env),
      },
      method: 'GET',
    },
  );

  return parsePatreonIdentityId(await response.text());
}
