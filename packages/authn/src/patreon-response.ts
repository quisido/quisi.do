import { getBaseHeaders } from './base-headers.js';
import { SAME_ORIGIN_POLICY } from './cross-origin-resource-policy.js';
import type { PatreonIdentity } from './patreon-identity.js';
import { getPatreonIdentity } from './patreon-identity.js';
import { createPatreonRedirectResponse } from './patreon-redirect-response.js';
import type { PatreonStateValidation } from './patreon-state.js';
import { getCsrfErrorCode, getPatreonStateValidation, MAX_PATREON_STATE_FIELD_LENGTH } from './patreon-state.js';
import type { PatreonAccessToken } from './patreon-token.js';
import { getPatreonAccessToken } from './patreon-token.js';
import { registerUserId } from './user-registration.js';

import { createToken } from '#lib/create-token.js';
import { ErrorCode } from '#lib/error-code.js';
import { getUserId } from '#lib/get-user-id.js';
import { logError } from '#lib/log.js';
import { OAuthProvider } from '#lib/oauth-provider.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

const getPatreonPreflightResponse = (env: ReadonlyDeep<Env>): ReadonlyDeep<Response> =>
  new Response(null, {
    headers: {
      ...getBaseHeaders(true, SAME_ORIGIN_POLICY),
      'access-control-allow-origin': env.ORIGIN,
      'access-control-max-age': '31536000',
    },
  });

const resolveUserId = async (identityId: string): Promise<null | number> =>
  await getUserId(OAuthProvider.Patreon, identityId);

const logPatreonOAuthError = (error: string): void => {
  const errorLog: string = JSON.stringify({
    code: ErrorCode.PatreonOAuthError,
    error: error.slice(0, MAX_PATREON_STATE_FIELD_LENGTH),
  });

  logError(new Error(errorLog));
};

const createPatreonAuthenticatedResponse = async (
  env: ReadonlyDeep<Env>,
  returnPath: string,
  identityId: string,
): Promise<ReadonlyDeep<Response>> => {
  const existingUserId: null | number = await resolveUserId(identityId);
  const userId: number = existingUserId ?? (await registerUserId(identityId));
  const token: string = await createToken(userId);

  return createPatreonRedirectResponse(env, returnPath, { errorCode: null, token });
};

const completePatreonCallbackResponse = async (
  env: ReadonlyDeep<Env>,
  returnPath: string,
  url: ReadonlyDeep<URL>,
): Promise<ReadonlyDeep<Response>> => {
  const code: null | string = url.searchParams.get('code');

  if (code === null || code.length === 0) {
    return createPatreonRedirectResponse(env, returnPath, { errorCode: ErrorCode.PatreonCodeMissing });
  }

  const accessToken: ReadonlyDeep<PatreonAccessToken> = await getPatreonAccessToken(env, code);

  if ('errorCode' in accessToken) {
    return createPatreonRedirectResponse(env, returnPath, { errorCode: accessToken.errorCode });
  }

  const identity: ReadonlyDeep<PatreonIdentity> = await getPatreonIdentity(env, accessToken.accessToken);

  if ('errorCode' in identity) {
    return createPatreonRedirectResponse(env, returnPath, { errorCode: identity.errorCode });
  }

  return await createPatreonAuthenticatedResponse(env, returnPath, identity.identityId);
};

const getPatreonCallbackErrorRedirect = (
  env: ReadonlyDeep<Env>,
  request: ReadonlyDeep<Request>,
  validation: ReadonlyDeep<PatreonStateValidation>,
): null | ReadonlyDeep<Response> => {
  const patreonOAuthError: null | string = new URL(request.url).searchParams.get('error');

  if (patreonOAuthError !== null) {
    logPatreonOAuthError(patreonOAuthError);

    return createPatreonRedirectResponse(env, validation.returnPath, { errorCode: ErrorCode.PatreonOAuthError });
  }

  if ('errorCode' in validation) {
    return createPatreonRedirectResponse(env, validation.returnPath, { errorCode: validation.errorCode });
  }

  const csrfErrorCode: null | ErrorCode = getCsrfErrorCode(validation.sessionId, request.headers.get('cookie'));

  if (csrfErrorCode !== null) {
    return createPatreonRedirectResponse(env, validation.returnPath, { errorCode: csrfErrorCode });
  }

  return null;
};

const getPatreonCallbackResponse = async (
  env: ReadonlyDeep<Env>,
  request: ReadonlyDeep<Request>,
): Promise<ReadonlyDeep<Response>> => {
  const url: ReadonlyDeep<URL> = new URL(request.url);
  const validation: ReadonlyDeep<PatreonStateValidation> = getPatreonStateValidation(url.searchParams.get('state'));
  const errorRedirect: null | ReadonlyDeep<Response> = getPatreonCallbackErrorRedirect(env, request, validation);

  if (errorRedirect !== null) {
    return errorRedirect;
  }

  return await completePatreonCallbackResponse(env, validation.returnPath, url);
};

export async function getPatreonResponse(
  env: ReadonlyDeep<Env>,
  isPreflight: boolean,
  request: ReadonlyDeep<Request>,
): Promise<ReadonlyDeep<Response>> {
  if (isPreflight) {
    return getPatreonPreflightResponse(env);
  }

  return await getPatreonCallbackResponse(env, request);
}
