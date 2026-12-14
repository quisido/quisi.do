import { isObjectRecord } from './is-object-record.js';
import { PATREON_USER_AGENT } from './patreon-user-agent.js';
import { assert } from '#lib/assert.js';
import { ErrorCode } from '#lib/error-code.js';
import { fetch } from '#lib/fetch.js';
import { formUrlEncoded } from '#lib/form-urlencoded.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

interface PatreonAccessTokenError {
  readonly errorCode: ErrorCode;
}

interface PatreonAccessTokenSuccess {
  readonly accessToken: string;
}

export type PatreonAccessToken =
  PatreonAccessTokenError | PatreonAccessTokenSuccess;

interface PatreonTokenBody {
  readonly isJson: boolean;
  readonly value?: unknown;
}

const HTTP_REDIRECTION: number = 300;

const PATREON_TOKEN_ERROR_CODES: ReadonlyDeep<Record<string, ErrorCode>> = {
  false: ErrorCode.PatreonTokenResponseErrorBodyNonRecord,
  true: ErrorCode.PatreonTokenResponseErrorBodyMissing,
};

function parsePatreonTokenBody(body: string): ReadonlyDeep<PatreonTokenBody> {
  try {
    const value: unknown = JSON.parse(body);

    return { isJson: true, value };
  } catch {
    return { isJson: false };
  }
}

function getPatreonTokenRequestBody(
  env: ReadonlyDeep<Env>,
  code: string,
): string {
  return formUrlEncoded({
    client_id: env.PATREON_OAUTH_CLIENT_ID,
    client_secret: env.PATREON_OAUTH_CLIENT_SECRET,
    code,
    grant_type: 'authorization_code',
    redirect_uri: env.PATREON_OAUTH_REDIRECT_URI,
  });
}

async function getPatreonTokenErrorCode(
  response: ReadonlyDeep<Response>,
): Promise<ErrorCode> {
  const body: string = await response.text();

  if (body.length === 0) {
    return ErrorCode.PatreonTokenResponseErrorBodyMissing;
  }

  const parse: ReadonlyDeep<PatreonTokenBody> = parsePatreonTokenBody(body);

  if (!parse.isJson) {
    return ErrorCode.PatreonTokenResponseErrorBodyInvalid;
  }

  const errorCode: ErrorCode | undefined =
    PATREON_TOKEN_ERROR_CODES[String(isObjectRecord(parse.value))];

  assert(errorCode !== undefined, 'Expected a Patreon token error code.');

  return errorCode;
}

function parsePatreonAccessToken(
  body: string,
): ReadonlyDeep<PatreonAccessToken> {
  const json: unknown = JSON.parse(body);
  assert(isObjectRecord(json), 'Expected a Patreon token JSON record.');

  const { access_token: accessToken } = json;
  assert(typeof accessToken === 'string', 'Expected a Patreon access token.');

  return { accessToken };
}

async function getPatreonAccessTokenFromResponse(
  response: ReadonlyDeep<Response>,
): Promise<ReadonlyDeep<PatreonAccessToken>> {
  if (response.status >= HTTP_REDIRECTION) {
    const errorCode: ErrorCode = await getPatreonTokenErrorCode(response);

    return { errorCode };
  }

  return parsePatreonAccessToken(await response.text());
}

export async function getPatreonAccessToken(
  env: ReadonlyDeep<Env>,
  code: string,
): Promise<ReadonlyDeep<PatreonAccessToken>> {
  const response: ReadonlyDeep<Response> = await fetch(
    `https://${env.PATREON_OAUTH_HOST}/api/oauth2/token`,
    {
      body: getPatreonTokenRequestBody(env, code),
      headers: {
        'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'user-agent': PATREON_USER_AGENT,
      },
      method: 'POST',
    },
  );

  return await getPatreonAccessTokenFromResponse(response);
}
