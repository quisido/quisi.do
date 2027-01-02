import { isObjectRecord } from './is-object-record.js';
import type { JsonBody } from './parse-json-body.js';
import { parseJsonBody } from './parse-json-body.js';
import { getPatreonUserAgent } from './patreon-user-agent.js';

import { ErrorCode } from '#lib/error-code.js';
import { fetch } from '#lib/fetch.js';
import { logError } from '#lib/log.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';
import { StatusCode } from '#lib/status-code.js';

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
  data: { invalid: ErrorCode.PatreonIdentityDataInvalid, missing: ErrorCode.PatreonIdentityDataMissing },
  id: { invalid: ErrorCode.PatreonIdentityIdInvalid, missing: ErrorCode.PatreonIdentityIdMissing },
};

const PATREON_IDENTITY_PII_FIELDS: readonly string[] = ['email', 'first_name', 'full_name', 'gender', 'last_name'];

const REDACTED_PII: string = '<REDACTED>';

const getPatreonIdentityUrl = (env: ReadonlyDeep<Env>): string => {
  const search: string = [
    `fields%5Bcampaign%5D=${PATREON_CAMPAIGN_FIELDS}`,
    `fields%5Buser%5D=${PATREON_USER_FIELDS}`,
  ].join('&');

  return `https://${env.PATREON_OAUTH_HOST}/api/oauth2/v2/identity?${search}`;
};

const redactPatreonIdentityValue = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map((entry: unknown): unknown => redactPatreonIdentityValue(entry));
  }

  if (isObjectRecord(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([field, entry]: readonly [string, unknown]): readonly [string, unknown] => [
        field,
        PATREON_IDENTITY_PII_FIELDS.includes(field) ? REDACTED_PII : redactPatreonIdentityValue(entry),
      ]),
    );
  }

  return value;
};

const redactPatreonIdentityBody = (body: string): string => {
  const parse: ReadonlyDeep<JsonBody> = parseJsonBody(body);

  return parse.isJson ? JSON.stringify(redactPatreonIdentityValue(parse.value)) : body;
};

const logPatreonIdentityError = (
  errorCode: ErrorCode,
  message: string,
  status: null | number,
): ReadonlyDeep<PatreonIdentity> => {
  const redactedMessage: string = redactPatreonIdentityBody(message);

  const errorLog: string =
    status === null
      ? JSON.stringify({ code: errorCode, message: redactedMessage })
      : JSON.stringify({ code: errorCode, message: redactedMessage, status });

  logError(new Error(errorLog));

  return { errorCode };
};

const parsePatreonIdentityId = (data: ReadonlyDeep<Record<string, unknown>>): ReadonlyDeep<PatreonIdentity> => {
  const { id } = data;

  if (id === undefined) {
    return { errorCode: PATREON_IDENTITY_FIELD_ERROR_CODES.id.missing };
  }

  if (typeof id !== 'string') {
    return { errorCode: PATREON_IDENTITY_FIELD_ERROR_CODES.id.invalid };
  }

  return id.length === 0 ? { errorCode: ErrorCode.PatreonIdentityIdEmpty } : { identityId: id };
};

const parsePatreonIdentityData = (data: unknown): ReadonlyDeep<PatreonIdentity> => {
  if (data === undefined) {
    return { errorCode: PATREON_IDENTITY_FIELD_ERROR_CODES.data.missing };
  }

  if (!isObjectRecord(data)) {
    return { errorCode: PATREON_IDENTITY_FIELD_ERROR_CODES.data.invalid };
  }

  return parsePatreonIdentityId(data);
};

const parsePatreonIdentity = (body: string): ReadonlyDeep<PatreonIdentity> => {
  const parse: ReadonlyDeep<JsonBody> = parseJsonBody(body);

  if (!parse.isJson || !isObjectRecord(parse.value)) {
    return { errorCode: ErrorCode.PatreonIdentityInvalid };
  }

  return parsePatreonIdentityData(parse.value['data']);
};

const getPatreonIdentityFromResponse = async (
  response: ReadonlyDeep<Response>,
): Promise<ReadonlyDeep<PatreonIdentity>> => {
  const body: string = await response.text();

  if (response.status >= StatusCode.MultipleChoices) {
    return response.status === StatusCode.Forbidden
      ? logPatreonIdentityError(ErrorCode.PatreonIdentityForbidden, body, null)
      : logPatreonIdentityError(ErrorCode.PatreonIdentityResponseError, body, response.status);
  }

  const identity: ReadonlyDeep<PatreonIdentity> = parsePatreonIdentity(body);

  return 'errorCode' in identity ? logPatreonIdentityError(identity.errorCode, body, null) : identity;
};

export async function getPatreonIdentity(
  env: ReadonlyDeep<Env>,
  accessToken: string,
): Promise<ReadonlyDeep<PatreonIdentity>> {
  const response: ReadonlyDeep<Response> = await fetch(getPatreonIdentityUrl(env), {
    headers: { authorization: `Bearer ${accessToken}`, 'user-agent': getPatreonUserAgent(env) },
    method: 'GET',
    redirect: 'manual',
  });

  return await getPatreonIdentityFromResponse(response);
}
