import { HTTP_REDIRECTION } from './http-status.js';
import { isObjectRecord } from './is-object-record.js';
import type { JsonBody } from './parse-json-body.js';
import { parseJsonBody } from './parse-json-body.js';
import { PATREON_USER_AGENT } from './patreon-user-agent.js';

import { ErrorCode } from '#lib/error-code.js';
import { fetch } from '#lib/fetch.js';
import { formUrlEncoded } from '#lib/form-urlencoded.js';
import { logError } from '#lib/log.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

interface PatreonAccessTokenError {
  readonly errorCode: ErrorCode;
}

interface PatreonAccessTokenSuccess {
  readonly accessToken: string;
}

export type PatreonAccessToken =
  PatreonAccessTokenError | PatreonAccessTokenSuccess;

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

function getPatreonTokenBodyErrorCode(
  body: string,
  parse: ReadonlyDeep<JsonBody>,
): ErrorCode {
  if (body.length === 0) {
    return ErrorCode.PatreonTokenResponseErrorBodyMissing;
  }

  return parse.isJson
    ? ErrorCode.PatreonTokenResponseErrorBodyNonRecord
    : ErrorCode.PatreonTokenResponseErrorBodyInvalid;
}

function parsePatreonAccessToken(
  value: ReadonlyDeep<Record<string, unknown>>,
): ReadonlyDeep<PatreonAccessToken> {
  const { access_token: accessToken } = value;

  if (accessToken === undefined) {
    return { errorCode: ErrorCode.PatreonTokenResponseMissing };
  }

  if (typeof accessToken !== 'string') {
    return { errorCode: ErrorCode.PatreonTokenResponseInvalid };
  }

  return { accessToken };
}

function logPatreonTokenError(
  errorCode: ErrorCode,
  body: string,
  status: number,
): ReadonlyDeep<PatreonAccessToken> {
  const errorLog: string =
    body.length === 0
      ? JSON.stringify({ code: errorCode, status })
      : JSON.stringify({ code: errorCode, message: body, status });

  logError(new Error(errorLog));

  return { errorCode };
}

async function getPatreonAccessTokenFromResponse(
  response: ReadonlyDeep<Response>,
): Promise<ReadonlyDeep<PatreonAccessToken>> {
  const body: string = await response.text();
  const parse: ReadonlyDeep<JsonBody> = parseJsonBody(body);

  if (
    response.status >= HTTP_REDIRECTION ||
    !parse.isJson ||
    !isObjectRecord(parse.value)
  ) {
    return logPatreonTokenError(
      getPatreonTokenBodyErrorCode(body, parse),
      body,
      response.status,
    );
  }

  const token: ReadonlyDeep<PatreonAccessToken> = parsePatreonAccessToken(
    parse.value,
  );

  return 'errorCode' in token
    ? logPatreonTokenError(token.errorCode, body, response.status)
    : token;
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
      redirect: 'manual',
    },
  );

  return await getPatreonAccessTokenFromResponse(response);
}
