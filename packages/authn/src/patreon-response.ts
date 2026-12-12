import assert from '../lib/assert.js';
import getBaseHeaders from './base-headers.js';
import { SAME_ORIGIN_POLICY } from './cross-origin-resource-policy.js';
import getPatreonIdentityId from './patreon-identity.js';
import createPatreonRedirectResponse from './patreon-redirect-response.js';
import {
  getCsrfErrorCode,
  getPatreonStateValidation,
} from './patreon-state.js';
import type { PatreonStateValidation } from './patreon-state.js';
import getPatreonAccessToken from './patreon-token.js';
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

function resolveUserId(identityId: string): ReadonlyDeep<Promise<number>> {
  return getUserId(OAuthProvider.Patreon, identityId).then(
    (userId: number | null): ReadonlyDeep<Promise<number>> | number => {
      assert(userId !== null);
      return userId;
    },
  );
}

function createPatreonAuthenticatedResponse(
  env: ReadonlyDeep<Env>,
  returnPath: string,
  accessToken: string,
): ReadonlyDeep<Promise<ReadonlyDeep<Response>>> {
  return getPatreonIdentityId(env, accessToken).then(
    (identityId: string): ReadonlyDeep<Promise<ReadonlyDeep<Response>>> =>
      resolveUserId(identityId)
        .then((userId: number): ReadonlyDeep<Promise<string>> =>
          createToken(userId),
        )
        .then((token: string): ReadonlyDeep<Response> =>
          createPatreonRedirectResponse(env, returnPath, {
            errorCode: null,
            token,
          }),
        ),
  );
}

function completePatreonCallbackResponse(
  env: ReadonlyDeep<Env>,
  returnPath: string,
  url: ReadonlyDeep<URL>,
): ReadonlyDeep<Promise<ReadonlyDeep<Response>>> {
  const code: null | string = url.searchParams.get('code');

  if (code === null || code.length === 0) {
    return Promise.resolve(
      createPatreonRedirectResponse(env, returnPath, {
        errorCode: ErrorCode.PatreonCodeMissing,
      }),
    );
  }

  return getPatreonAccessToken(env, code).then(
    (
      accessToken: ReadonlyDeep<PatreonAccessToken>,
    ):
      | ReadonlyDeep<Response>
      | ReadonlyDeep<Promise<ReadonlyDeep<Response>>> => {
      if ('errorCode' in accessToken) {
        return createPatreonRedirectResponse(env, returnPath, {
          errorCode: accessToken.errorCode,
        });
      }

      return createPatreonAuthenticatedResponse(
        env,
        returnPath,
        accessToken.accessToken,
      );
    },
  );
}

function getPatreonCallbackResponse(
  env: ReadonlyDeep<Env>,
  request: ReadonlyDeep<Request>,
): ReadonlyDeep<Promise<ReadonlyDeep<Response>>> {
  const url: ReadonlyDeep<URL> = new URL(request.url);
  const validation: ReadonlyDeep<PatreonStateValidation> =
    getPatreonStateValidation(url.searchParams.get('state'));

  if ('errorCode' in validation) {
    return Promise.resolve(
      createPatreonRedirectResponse(env, validation.returnPath, {
        errorCode: validation.errorCode,
      }),
    );
  }

  const csrfErrorCode: ErrorCode | null = getCsrfErrorCode(
    validation.sessionId,
    request.headers.get('cookie'),
  );

  if (csrfErrorCode !== null) {
    return Promise.resolve(
      createPatreonRedirectResponse(env, validation.returnPath, {
        errorCode: csrfErrorCode,
      }),
    );
  }

  return completePatreonCallbackResponse(env, validation.returnPath, url);
}

export default function getPatreonResponse(
  env: ReadonlyDeep<Env>,
  isPreflight: boolean,
  request: ReadonlyDeep<Request>,
): ReadonlyDeep<Promise<ReadonlyDeep<Response>>> {
  if (isPreflight) {
    return Promise.resolve(getPatreonPreflightResponse(env));
  }

  return getPatreonCallbackResponse(env, request);
}
