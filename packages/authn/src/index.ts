import { ALLOWED_METHODS } from './allowed-methods.js';
import { getFaviconIcoResponse } from './favicon-ico-response.js';
import { getMethodNotAllowedResponse } from './method-not-allowed-response.js';
import { getNotFoundResponse } from './not-found-response.js';
import { getPatreonResponse } from './patreon-response.js';
import { rejectRequest } from './rejected-request.js';
import { getRobotsTxtResponse } from './robots-txt-response.js';
import { getRootResponse } from './root-response.js';
import { getWhoAmIResponse } from './who-am-i-response.js';

import type { ReadonlyDeep } from '#lib/readonly-deep.js';

type Route = (
  env: ReadonlyDeep<Env>,
  isPreflight: boolean,
  request: ReadonlyDeep<Request>,
) => ReadonlyDeep<Response> | ReadonlyDeep<Promise<ReadonlyDeep<Response>>>;

function getRoute(pathname: string): ReadonlyDeep<Route | undefined> {
  switch (pathname) {
    case '/':
      return (
        env: ReadonlyDeep<Env>,
        isPreflight: boolean,
      ): ReadonlyDeep<Response> => getRootResponse(env.ORIGIN, isPreflight);

    case '/favicon.ico':
      return (
        env: ReadonlyDeep<Env>,
        isPreflight: boolean,
      ): ReadonlyDeep<Response> =>
        getFaviconIcoResponse(env.ORIGIN, isPreflight);

    case '/patreon/':
      return getPatreonResponse;

    case '/robots.txt':
      return (
        env: ReadonlyDeep<Env>,
        isPreflight: boolean,
      ): ReadonlyDeep<Response> =>
        getRobotsTxtResponse(env.ORIGIN, isPreflight);

    case '/whoami/':
      return (
        env: ReadonlyDeep<Env>,
        isPreflight: boolean,
      ): ReadonlyDeep<Response> => getWhoAmIResponse(env.ORIGIN, isPreflight);

    default:
      return undefined;
  }
}

const WORKER: ReadonlyDeep<{
  fetch: (
    request: ReadonlyDeep<Request>,
    env: ReadonlyDeep<Env>,
  ) => ReadonlyDeep<Promise<Response>>;
}> = {
  async fetch(
    request: ReadonlyDeep<Request>,
    env: ReadonlyDeep<Env>,
  ): Promise<ReadonlyDeep<Response>> {
    const url: ReadonlyDeep<URL> = new URL(request.url);
    const isPreflight: boolean = request.method === 'OPTIONS';
    const route: ReadonlyDeep<Route | undefined> = getRoute(url.pathname);

    if (route === undefined) {
      return rejectRequest(
        request.method,
        url.pathname,
        getNotFoundResponse(env.ORIGIN, isPreflight),
      );
    }

    if (!Object.hasOwn(ALLOWED_METHODS, request.method)) {
      return rejectRequest(
        request.method,
        url.pathname,
        getMethodNotAllowedResponse(env.ORIGIN, request.method),
      );
    }

    return await route(env, isPreflight, request);
  },
};

export default WORKER;
