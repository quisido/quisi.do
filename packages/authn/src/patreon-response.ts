import { assert } from '#lib/assert.js';
import { getBaseHeaders } from './base-headers.js';
import { SAME_ORIGIN_POLICY } from './cross-origin-resource-policy.js';
import { getPatreonIdentityId } from './patreon-identity.js';
import { createPatreonRedirectResponse } from './patreon-redirect-response.js';
import {
  getCsrfErrorCode,
  getPatreonStateValidation,
} from './patreon-state.js';
import type { PatreonStateValidation } from './patreon-state.js';
import { getPatreonAccessToken } from './patreon-token.js';
import type { PatreonAccessToken } from './patreon-token.js';
import { createToken } from '#lib/create-token.js';
import { ErrorCode } from '#lib/error-code.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';
import { getUserId } from '#lib/get-user-id.js';
import { OAuthProvider } from '#lib/oauth-provider.js';

function getPatreonPreflightResponse(
  env: ReadonlyDeep<Env>,
): ReadonlyDeep<Response> {
  return new Response(null, {
    headers: {
      ...getBaseHeaders(true, SAME_ORIGIN_POLICY),
      'access-control-allow-origin': env.ORIGIN,
      'access-control-max-age': '31536000',
    },
  });
}

async function resolveUserId(identityId: string): Promise<number> {
  const userId: null | number = await getUserId(
    OAuthProvider.Patreon,
    identityId,
  );
  assert(userId !== null, 'Expected a user for the Patreon identity ID.');

  return userId;
}

async function createPatreonAuthenticatedResponse(
  env: ReadonlyDeep<Env>,
  returnPath: string,
  accessToken: string,
): Promise<ReadonlyDeep<Response>> {
  const identityId: string = await getPatreonIdentityId(env, accessToken);
  const userId: number = await resolveUserId(identityId);
  const token: string = await createToken(userId);

  return createPatreonRedirectResponse(env, returnPath, {
    errorCode: null,
    token,
  });
}

async function completePatreonCallbackResponse(
  env: ReadonlyDeep<Env>,
  returnPath: string,
  url: ReadonlyDeep<URL>,
): Promise<ReadonlyDeep<Response>> {
  const code: null | string = url.searchParams.get('code');

  if (code === null || code.length === 0) {
    return createPatreonRedirectResponse(env, returnPath, {
      errorCode: ErrorCode.PatreonCodeMissing,
    });
  }

  const accessToken: ReadonlyDeep<PatreonAccessToken> =
    await getPatreonAccessToken(env, code);

  if ('errorCode' in accessToken) {
    return createPatreonRedirectResponse(env, returnPath, {
      errorCode: accessToken.errorCode,
    });
  }

  return await createPatreonAuthenticatedResponse(
    env,
    returnPath,
    accessToken.accessToken,
  );
}

async function getPatreonCallbackResponse(
  env: ReadonlyDeep<Env>,
  request: ReadonlyDeep<Request>,
): Promise<ReadonlyDeep<Response>> {
  const url: ReadonlyDeep<URL> = new URL(request.url);
  const validation: ReadonlyDeep<PatreonStateValidation> =
    getPatreonStateValidation(url.searchParams.get('state'));

  if ('errorCode' in validation) {
    return createPatreonRedirectResponse(env, validation.returnPath, {
      errorCode: validation.errorCode,
    });
  }

  const csrfErrorCode: null | ErrorCode = getCsrfErrorCode(
    validation.sessionId,
    request.headers.get('cookie'),
  );

  if (csrfErrorCode !== null) {
    return createPatreonRedirectResponse(env, validation.returnPath, {
      errorCode: csrfErrorCode,
    });
  }

  return await completePatreonCallbackResponse(env, validation.returnPath, url);
}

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
