import { HTTP_FORBIDDEN, HTTP_REDIRECTION } from './http-status.js';
import { isObjectRecord } from './is-object-record.js';
import type { JsonBody } from './parse-json-body.js';
import { parseJsonBody } from './parse-json-body.js';
import { getPatreonUserAgent } from './patreon-user-agent.js';

import { ErrorCode } from '#lib/error-code.js';
import { fetch } from '#lib/fetch.js';
import { logError } from '#lib/log.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

interface PatreonIdentityError {
  readonly errorCode: ErrorCode;
}

interface PatreonIdentitySuccess {
  readonly identityId: string;
}

export type PatreonIdentity = PatreonIdentityError | PatreonIdentitySuccess;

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

type PatreonIdentityField = 'data' | 'id';

const PATREON_IDENTITY_FIELD_ERROR_CODES: ReadonlyDeep<
  Record<PatreonIdentityField, Record<'invalid' | 'missing', ErrorCode>>
> = {
  data: {
    invalid: ErrorCode.PatreonIdentityDataInvalid,
    missing: ErrorCode.PatreonIdentityDataMissing,
  },
  id: {
    invalid: ErrorCode.PatreonIdentityIdInvalid,
    missing: ErrorCode.PatreonIdentityIdMissing,
  },
};

function getPatreonIdentityUrl(env: ReadonlyDeep<Env>): string {
  const search: string = [
    `fields%5Bcampaign%5D=${PATREON_CAMPAIGN_FIELDS}`,
    `fields%5Buser%5D=${PATREON_USER_FIELDS}`,
  ].join('&');

  return `https://${env.PATREON_OAUTH_HOST}/api/oauth2/v2/identity?${search}`;
}

function logPatreonIdentityError(
  errorCode: ErrorCode,
  message: string,
  status: null | number,
): ReadonlyDeep<PatreonIdentity> {
  const errorLog: string =
    status === null
      ? JSON.stringify({ code: errorCode, message })
      : JSON.stringify({ code: errorCode, message, status });

  logError(new Error(errorLog));

  return { errorCode };
}

function parsePatreonIdentityId(
  data: ReadonlyDeep<Record<string, unknown>>,
): ReadonlyDeep<PatreonIdentity> {
  const { id } = data;

  if (id === undefined) {
    return { errorCode: PATREON_IDENTITY_FIELD_ERROR_CODES.id.missing };
  }

  return typeof id === 'string'
    ? { identityId: id }
    : { errorCode: PATREON_IDENTITY_FIELD_ERROR_CODES.id.invalid };
}

function parsePatreonIdentityData(
  data: unknown,
): ReadonlyDeep<PatreonIdentity> {
  if (data === undefined) {
    return { errorCode: PATREON_IDENTITY_FIELD_ERROR_CODES.data.missing };
  }

  if (!isObjectRecord(data)) {
    return { errorCode: PATREON_IDENTITY_FIELD_ERROR_CODES.data.invalid };
  }

  return parsePatreonIdentityId(data);
}

function parsePatreonIdentity(body: string): ReadonlyDeep<PatreonIdentity> {
  const parse: ReadonlyDeep<JsonBody> = parseJsonBody(body);

  if (!parse.isJson || !isObjectRecord(parse.value)) {
    return { errorCode: ErrorCode.PatreonIdentityInvalid };
  }

  return parsePatreonIdentityData(parse.value['data']);
}

async function getPatreonIdentityFromResponse(
  response: ReadonlyDeep<Response>,
): Promise<ReadonlyDeep<PatreonIdentity>> {
  const body: string = await response.text();

  if (response.status >= HTTP_REDIRECTION) {
    return response.status === HTTP_FORBIDDEN
      ? logPatreonIdentityError(ErrorCode.PatreonIdentityForbidden, body, null)
      : logPatreonIdentityError(
          ErrorCode.PatreonIdentityResponseError,
          body,
          response.status,
        );
  }

  const identity: ReadonlyDeep<PatreonIdentity> = parsePatreonIdentity(body);

  return 'errorCode' in identity
    ? logPatreonIdentityError(identity.errorCode, body, null)
    : identity;
}

export async function getPatreonIdentity(
  env: ReadonlyDeep<Env>,
  accessToken: string,
): Promise<ReadonlyDeep<PatreonIdentity>> {
  const response: ReadonlyDeep<Response> = await fetch(
    getPatreonIdentityUrl(env),
    {
      headers: {
        authorization: `Bearer ${accessToken}`,
        'user-agent': getPatreonUserAgent(env),
      },
      method: 'GET',
      redirect: 'manual',
    },
  );

  return await getPatreonIdentityFromResponse(response);
}
