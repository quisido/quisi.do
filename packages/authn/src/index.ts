import type { ReadonlyDeep } from "#lib/readonly-deep.js";
import ALLOWED_METHODS from "./allowed-methods.js";
import getFaviconIcoResponse from "./favicon-ico-response.js";
import getMethodNotAllowedResponse from "./method-not-allowed-response.js";
import getNotFoundResponse from "./not-found-response.js";
import getPatreonResponse from "./patreon-response.js";
import getRobotsTxtResponse from "./robots-txt-response.js";
import getRootResponse from "./root-response.js";
import getWhoAmIResponse from "./who-am-i-response.js";

type Route = (
	env: ReadonlyDeep<Env>,
	isPreflight: boolean,
	request: ReadonlyDeep<Request>,
) => ReadonlyDeep<Response> | ReadonlyDeep<Promise<ReadonlyDeep<Response>>>;

const ROUTES: ReadonlyDeep<Record<string, Route>> = {
	"/": (env: ReadonlyDeep<Env>, isPreflight: boolean): ReadonlyDeep<Response> =>
		getRootResponse(env.ORIGIN, isPreflight),
	"/favicon.ico": (
		env: ReadonlyDeep<Env>,
		isPreflight: boolean,
	): ReadonlyDeep<Response> => getFaviconIcoResponse(env.ORIGIN, isPreflight),
	"/patreon/": getPatreonResponse,
	"/robots.txt": (
		env: ReadonlyDeep<Env>,
		isPreflight: boolean,
	): ReadonlyDeep<Response> => getRobotsTxtResponse(env.ORIGIN, isPreflight),
	"/whoami/": (
		env: ReadonlyDeep<Env>,
		isPreflight: boolean,
	): ReadonlyDeep<Response> => getWhoAmIResponse(env.ORIGIN, isPreflight),
};

function getRoute(pathname: string): ReadonlyDeep<Route | undefined> {
	return Object.hasOwn(ROUTES, pathname) ? ROUTES[pathname] : undefined;
}

export default {
	fetch(
		request: ReadonlyDeep<Request>,
		env: ReadonlyDeep<Env>,
	): ReadonlyDeep<Promise<Response>> {
		const url: ReadonlyDeep<URL> = new URL(request.url);
		const isPreflight: boolean = request.method === "OPTIONS";
		const route: ReadonlyDeep<Route | undefined> = getRoute(url.pathname);

		if (route === undefined) {
			return Promise.resolve(getNotFoundResponse(env.ORIGIN, isPreflight));
		}

		if (!Object.hasOwn(ALLOWED_METHODS, request.method)) {
			return Promise.resolve(
				getMethodNotAllowedResponse(env.ORIGIN, request.method),
			);
		}

		return Promise.resolve().then(() =>
			route(env, isPreflight, request),
		);
	},
};
