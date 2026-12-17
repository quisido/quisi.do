import { env, exports as worker } from 'cloudflare:workers';
import type { JWTPayload } from 'jose';
import { assert, expect } from 'vitest';
import { expectToContainExactly } from './expect-to-contain-exactly.js';
import type { ExpectedRequest } from './mock-fetch.js';
import { REQUEST_QUEUE } from './mock-fetch.js';
import { toJwtPayload } from './to-jwt-payload.js';

import type { ErrorCode } from '#lib/error-code.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';
import { StatusCode } from '#lib/status-code.js';

interface FetchOptions {
  readonly expectedRequests?:
    ReadonlyArray<Readonly<ExpectedRequest>> | undefined;
  readonly headers?: Readonly<Record<string, string>> | undefined;
  readonly method?: string | undefined;
}

interface FetchTestUtils {
  readonly expectAuthCookie: (userId: number | string) => Promise<void>;
  readonly expectContentType: (type: string) => void;
  readonly expectCrossOriginResourcePolicy: (
    policy: 'cross-origin' | 'same-origin' | 'same-site',
  ) => void;
  readonly expectErrorRedirect: (
    code: ErrorCode,
    returnPath?: string | undefined,
  ) => Promise<void>;
  readonly expectHeaders: (headers: Readonly<Record<string, string>>) => void;
  readonly expectNoBody: () => Promise<void>;
  readonly expectPermanentCache: () => void;
  readonly expectRedirect: (to: string) => Promise<void>;
  readonly expectStatus: (code: StatusCode) => void;
  readonly expectUncacheable: () => void;
  readonly response: ReadonlyDeep<Response>;
}

export type { FetchOptions, FetchTestUtils };

const entryToString = ([key, value]: readonly [string, string]): string =>
  `${key}: ${value}`;
const headersToString = (headers: Readonly<Headers>): string =>
  [...headers.entries()].map(entryToString).join('\n');

export async function fetch(
  url: string,
  { headers = {}, method = 'GET', expectedRequests = [] }: FetchOptions = {},
): Promise<FetchTestUtils> {
  for (const expectedRequest of expectedRequests) {
    REQUEST_QUEUE.add(expectedRequest);
  }

  const response: ReadonlyDeep<Response> = await worker.default.fetch(
    `${env.ORIGIN}${url}`,
    { headers, method, redirect: 'manual' },
  );

  for (const expectedRequest of expectedRequests) {
    assert(
      !REQUEST_QUEUE.has(expectedRequest),
      `Expected to have made fetch request with ${JSON.stringify(expectedRequest[1])}`,
    );
  }

  const responseHeaders: Readonly<Record<string, string>> = Object.fromEntries(
    response.headers.entries(),
  );

  expect(responseHeaders).toHaveProperty('access-control-allow-origin');
  expect(responseHeaders).toHaveProperty('cross-origin-resource-policy');

  // Universal headers
  expect(responseHeaders).toMatchObject({
    allow: 'GET, OPTIONS',
    'access-control-allow-credentials': 'true',
    'access-control-allow-headers': 'Baggage, Sentry-Trace',
    'access-control-allow-methods': 'GET, OPTIONS',
    'access-control-expose-headers': 'allow',
    'content-security-policy': "frame-ancestors 'none';",
    'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
  });

  switch (method) {
    // Universal GET headers
    case 'GET':
    case 'HEAD': {
      expect(responseHeaders).toMatchObject({ 'x-frame-options': 'DENY' });

      break;
    }

    // Universal OPTIONS headers
    case 'OPTIONS': {
      expect(responseHeaders).toMatchObject({
        'access-control-max-age': '31536000',
      });
      expect(responseHeaders).not.toHaveProperty('cache-control');
      expect(responseHeaders).not.toHaveProperty('content-type');
      expect(responseHeaders).not.toHaveProperty('x-content-type-options');

      break;
    }
  }

  const headersStr: string = headersToString(response.headers);

  expect(headersStr).not.toContain(env.JWT_ENCRYPTION_SECRET);
  expect(headersStr).not.toContain(env.PATREON_OAUTH_CLIENT_SECRET);

  const expectHeaders = (
    expectedHeaders: Readonly<Record<string, string>>,
  ): void => {
    expect(responseHeaders).toMatchObject(expectedHeaders);
  };

  const expectNoBody = async (): Promise<void> => {
    const responseText: string = await response.text();

    expect(responseText).toBe('');
  };

  const expectStatus = (code: StatusCode): void => {
    expect(response.status).toBe(code);
  };

  const expectUncacheable = (): void => {
    expect(responseHeaders).toMatchObject({
      'cache-control': 'no-store',
      vary: '*',
    });
  };

  const expectRedirect = async (to: string): Promise<void> => {
    expectStatus(StatusCode.SeeOther);
    expectHeaders({ 'content-location': to, location: to });
    await expectNoBody();
  };

  return {
    expectAuthCookie: async (userId: number | string): Promise<void> => {
      const setCookie: string | null = response.headers.get('set-cookie');
      assert(setCookie !== null, 'Expected a `set-cookie` header.');
      const [cookieValue, ...cookieParts]: readonly string[] =
        setCookie.split('; ');

      assert(cookieValue !== undefined);
      expect(cookieValue).toMatch(/^__Secure-Authentication-Token=[^;]+$/u);
      const payload: JWTPayload = await toJwtPayload(cookieValue);
      expect(payload).toMatchObject({
        sub: typeof userId === 'number' ? userId.toString() : userId,
      });

      expectToContainExactly(
        cookieParts,
        [
          `Domain=${env.COOKIE_DOMAIN}`,
          'Max-Age=86400',
          'HttpOnly',
          'Partitioned',
          'Path=/',
          'SameSite=Lax',
          'Secure',
        ],
        'Expected secure authentication token cookie to contain all required parts.',
      );
    },

    expectContentType: (contentType: string): void => {
      expect(responseHeaders).toMatchObject({
        'content-type': contentType,
        'x-content-type-options': 'nosniff',
      });
    },

    expectCrossOriginResourcePolicy: (
      policy: 'cross-origin' | 'same-origin' | 'same-site',
    ): void => {
      expectHeaders({ 'cross-origin-resource-policy': policy });
    },

    expectErrorRedirect: async (
      code: ErrorCode,
      returnPath = '/',
    ): Promise<void> => {
      expectUncacheable();
      const errorUrl = `${env.ORIGIN}${returnPath}#authn:error=${code.toString()}`;
      await expectRedirect(errorUrl);
    },

    expectHeaders,
    expectNoBody,

    expectPermanentCache: (): void => {
      expect(responseHeaders).toMatchObject({
        'cache-control': 'immutable, max-age=31536000, public',
      });
      expect(responseHeaders).not.toHaveProperty('vary');
    },

    expectRedirect,
    expectStatus,
    expectUncacheable,
    response,
  };
}
