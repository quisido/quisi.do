import assert from "#lib/assert.js";
import { createToken } from "#lib/create-token.js";
import { ErrorCode } from "#lib/error-code.js";
import { fetch } from "#lib/fetch.js";
import { formUrlEncoded } from "#lib/form-urlencoded.js";
import now from "#lib/now.js";
import type { ReadonlyDeep } from "#lib/readonly-deep.js";
import { StatusCode } from "#lib/status-code.js";
import { toUserId } from "#lib/to-user-id.js";
import getBaseHeaders from "./base-headers.js";

interface PatreonState {
	readonly returnPath?: unknown;
	readonly sessionId?: unknown;
}

type PatreonStateField = keyof PatreonState;

interface PatreonStateError {
	readonly errorCode: ErrorCode;
	readonly returnPath: string;
}

interface PatreonStateSuccess {
	readonly returnPath: string;
	readonly sessionId: string;
}

type PatreonStateValidation = PatreonStateError | PatreonStateSuccess;

interface PatreonStateParseError {
	readonly errorCode: ErrorCode;
}

interface PatreonStateParseSuccess {
	readonly state: unknown;
}

type PatreonStateParse = PatreonStateParseError | PatreonStateParseSuccess;

const AUTHENTICATION_COOKIE_NAME: string = "__Secure-Authentication-Token";

const COOKIE_MAX_AGE: number = 86_400;

const DEFAULT_RETURN_PATH: string = "/";

const HTTP_REDIRECTION: number = 300;

const MAX_PATREON_STATE_FIELD_LENGTH: number = 2_048;

const MILLISECONDS_PER_SECOND: number = 1_000;

const PATREON_CAMPAIGN_FIELDS: readonly string[] = ["summary", "is_monthly"];

const PATREON_PROVIDER_ID: string = "0";

const PATREON_USER_AGENT: string = "quisido.dev";

const PATREON_USER_FIELDS: readonly string[] = [
	"about",
	"can_see_nsfw",
	"created",
	"email",
	"first_name",
	"full_name",
	"hide_pledges",
	"image_url",
	"is_email_verified",
	"last_name",
	"like_count",
	"social_connections",
	"thumb_url",
	"url",
	"vanity",
];

const SESSION_ID_COOKIE_NAME: string = "__Secure-Session-ID";

const PATREON_STATE_FIELD_ERROR_CODES: ReadonlyDeep<
	Record<PatreonStateField, Record<"missing" | "invalid", ErrorCode>>
> = {
	"returnPath": {
		"invalid": ErrorCode.PatreonStateReturnPathInvalid,
		"missing": ErrorCode.PatreonStateReturnPathMissing,
	},
	"sessionId": {
		"invalid": ErrorCode.PatreonStateSessionIdInvalid,
		"missing": ErrorCode.PatreonStateSessionIdMissing,
	},
};

const PATREON_CSRF_ERROR_CODES: ReadonlyDeep<Record<string, ErrorCode | null>> =
	{
		"false": ErrorCode.PatreonCsrfInvalid,
		"true": null,
	};

const PATREON_TOKEN_ERROR_CODES: ReadonlyDeep<Record<string, ErrorCode>> = {
	"false": ErrorCode.PatreonTokenResponseErrorBodyNonRecord,
	"true": ErrorCode.PatreonTokenResponseErrorBodyMissing,
};

function isObjectRecord(value: unknown): value is Readonly<Record<string, unknown>> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPatreonStateFieldValue(
	field: PatreonStateField,
	value: string,
): boolean {
	return (
		value.length > 0 &&
		value.length <= MAX_PATREON_STATE_FIELD_LENGTH &&
		(field !== "returnPath" ||
			/^\/(?!\/)[\x21\x22\x24-\x5b\x5d-\x7e]*$/u.test(value))
	);
}

function isPatreonStateFieldString(
	field: PatreonStateField,
	value: unknown,
): value is string {
	return typeof value === "string" && isPatreonStateFieldValue(field, value);
}

function getPatreonStateFieldErrorCode(
	field: PatreonStateField,
	value: unknown,
): ErrorCode | null {
	if (value === undefined) {
		return PATREON_STATE_FIELD_ERROR_CODES[field]["missing"];
	}

	return isPatreonStateFieldString(field, value)
		? null
		: PATREON_STATE_FIELD_ERROR_CODES[field]["invalid"];
}

function parsePatreonState(state: string): ReadonlyDeep<PatreonStateParse> {
	try {
		return { state: JSON.parse(state) };
	} catch {
		return { errorCode: ErrorCode.PatreonStateNonJson };
	}
}

function validatePatreonState(
	stateValue: ReadonlyDeep<PatreonState>,
): ReadonlyDeep<PatreonStateValidation> {
	const returnPath: string = isPatreonStateFieldString(
		"returnPath",
		stateValue["returnPath"],
	)
		? stateValue["returnPath"]
		: DEFAULT_RETURN_PATH;

	const returnPathErrorCode: ErrorCode | null = getPatreonStateFieldErrorCode(
		"returnPath",
		stateValue["returnPath"],
	);

	const sessionIdErrorCode: ErrorCode | null = getPatreonStateFieldErrorCode(
		"sessionId",
		stateValue["sessionId"],
	);

	const errorCode: ErrorCode | null = returnPathErrorCode ?? sessionIdErrorCode;

	if (errorCode !== null) {
		return { errorCode, returnPath };
	}

	assert(isPatreonStateFieldString("sessionId", stateValue["sessionId"]));

	return { returnPath, sessionId: stateValue["sessionId"] };
}

function getPatreonStateValidation(
	state: null | string,
): ReadonlyDeep<PatreonStateValidation> {
	if (state === null) {
		return {
			errorCode: ErrorCode.PatreonStateMissing,
			returnPath: DEFAULT_RETURN_PATH,
		};
	}

	const parse: ReadonlyDeep<PatreonStateParse> = parsePatreonState(state);

	if ("errorCode" in parse) {
		return {
			errorCode: parse.errorCode,
			returnPath: DEFAULT_RETURN_PATH,
		};
	}

	if (!isObjectRecord(parse.state)) {
		return {
			errorCode: ErrorCode.PatreonStateNonRecord,
			returnPath: DEFAULT_RETURN_PATH,
		};
	}

	return validatePatreonState(parse.state);
}

function getCsrfErrorCode(
	sessionId: string,
	cookieHeader: null | string,
): ErrorCode | null {
	const sessionIdCookieValues: string =
		cookieHeader
			?.split(";")
			.map((cookiePair: string): string => cookiePair.trim())
			.filter((cookiePair: string): boolean =>
				cookiePair.startsWith(`${SESSION_ID_COOKIE_NAME}=`),
			)
			.map(
				(cookiePair: string): string =>
					cookiePair.slice(SESSION_ID_COOKIE_NAME.length + 1),
			)
			.filter((cookieValue: string): boolean => cookieValue.length > 0)
			.join(";") ?? "";

	if (sessionIdCookieValues.length === 0) {
		return ErrorCode.PatreonCsrfMissing;
	}

	const csrfErrorCode: ErrorCode | null | undefined =
		PATREON_CSRF_ERROR_CODES[
			String(
				sessionIdCookieValues
					.split(";")
					.every(
						(cookieValue: string): boolean => cookieValue === sessionId,
					),
			)
		];

	assert(csrfErrorCode !== undefined);

	return csrfErrorCode;
}

function getPatreonTokenRequestBody(env: ReadonlyDeep<Env>, code: string): string {
	return formUrlEncoded({
		"client_id": env.PATREON_OAUTH_CLIENT_ID,
		"client_secret": env.PATREON_OAUTH_CLIENT_SECRET,
		"code": code,
		"grant_type": "authorization_code",
		"redirect_uri": env.PATREON_OAUTH_REDIRECT_URI,
	});
}

async function getPatreonTokenErrorCode(
	response: Readonly<Response>,
): Promise<ErrorCode> {
	const body: string = await response.text();

	if (body.length === 0) {
		return ErrorCode.PatreonTokenResponseErrorBodyMissing;
	}

	let json: unknown;
	try {
		json = JSON.parse(body);
	} catch {
		return ErrorCode.PatreonTokenResponseErrorBodyInvalid;
	}

	const errorCode: ErrorCode | undefined =
		PATREON_TOKEN_ERROR_CODES[String(isObjectRecord(json))];

	assert(errorCode !== undefined);

	return errorCode;
}

async function getPatreonAccessToken(
	env: ReadonlyDeep<Env>,
	code: string,
): Promise<ReadonlyDeep<PatreonAccessToken>> {
	const response: Readonly<Response> = await fetch(
		`https://${env.PATREON_OAUTH_HOST}/api/oauth2/token`,
		{
			"body": getPatreonTokenRequestBody(env, code),
			"headers": {
				"content-type": "application/x-www-form-urlencoded; charset=UTF-8",
				"user-agent": PATREON_USER_AGENT,
			},
			"method": "POST",
		},
	);

	if (response.status >= HTTP_REDIRECTION) {
		return { "errorCode": await getPatreonTokenErrorCode(response) };
	}

	const json: unknown = JSON.parse(await response.text());
	assert(isObjectRecord(json));

	const { access_token: accessToken } = json;
	assert(typeof accessToken === "string");

	return { accessToken };
}

function getPatreonIdentityUrl(env: ReadonlyDeep<Env>): string {
	const search: string = [
		`fields%5Bcampaign%5D=${PATREON_CAMPAIGN_FIELDS.join(",")}`,
		`fields%5Buser%5D=${PATREON_USER_FIELDS.join(",")}`,
	].join("&");

	return `https://${env.PATREON_OAUTH_HOST}/api/oauth2/v2/identity?${search}`;
}

async function createUserId(
	env: ReadonlyDeep<Env>,
	identityId: string,
): Promise<number> {
	const [result] = await env.AUTHN_DB.batch([
		env.AUTHN_DB.prepare(
			"INSERT INTO users (registrationTimestamp) VALUES (?);",
		).bind(Math.floor(now() / MILLISECONDS_PER_SECOND)),
		env.AUTHN_DB.prepare(
			"INSERT INTO oauth (userId, oAuthProvider, oAuthId) SELECT last_insert_rowid(), ?, ?;",
		).bind(PATREON_PROVIDER_ID, identityId),
	]);

	assert(result !== undefined, "Failed to create user.");

	const userId: number = result.meta.last_row_id;
	assert(Number.isSafeInteger(userId), "Failed to create user.");
	assert(userId > 0, "Failed to create user.");

	return userId;
}

async function getPatreonIdentityId(
	env: ReadonlyDeep<Env>,
	accessToken: string,
): Promise<string> {
	const response: Readonly<Response> = await fetch(
		getPatreonIdentityUrl(env),
		{
			"headers": {
				"authorization": `Bearer ${accessToken}`,
				"user-agent": PATREON_USER_AGENT,
			},
			"method": "GET",
		},
	);

	const json: unknown = JSON.parse(await response.text());
	assert(isObjectRecord(json));

	const { data } = json;
	assert(isObjectRecord(data));

	const { id } = data;
	assert(typeof id === "string");

	return id;
}

interface PatreonAccessTokenError {
	readonly errorCode: ErrorCode;
}

interface PatreonAccessTokenSuccess {
	readonly accessToken: string;
}

type PatreonAccessToken = PatreonAccessTokenError | PatreonAccessTokenSuccess;

function createAuthenticationCookie(
	env: ReadonlyDeep<Env>,
	token: string,
): string {
	return [
		`${AUTHENTICATION_COOKIE_NAME}=${token}`,
		`Domain=${env.COOKIE_DOMAIN}`,
		`Max-Age=${String(COOKIE_MAX_AGE)}`,
		"HttpOnly",
		"Partitioned",
		"Path=/",
		"SameSite=Lax",
		"Secure",
	].join("; ");
}

function createPatreonRedirectResponse(
	env: ReadonlyDeep<Env>,
	returnPath: string,
	errorCode: ErrorCode | null,
	token?: string,
): ReadonlyDeep<Response> {
	const location: string = `${env.ORIGIN}${returnPath}${
		errorCode === null ? "" : `#authn:error=${String(errorCode)}`
	}`;

	return new Response(null, {
		"headers": {
			...getBaseHeaders(false),
			"access-control-allow-origin": env.ORIGIN,
			"cache-control": "no-store",
			"content-location": location,
			"location": location,
			...(token === undefined
				? {}
				: {
						"set-cookie": createAuthenticationCookie(env, token),
					}),
			"vary": "*",
		},
		"status": StatusCode.SeeOther,
	});
}

export default async function getPatreonResponse(
	env: ReadonlyDeep<Env>,
	isPreflight: boolean,
	request: ReadonlyDeep<Request>,
): Promise<ReadonlyDeep<Response>> {
	if (isPreflight) {
		return new Response(null, {
			"headers": {
				...getBaseHeaders(true),
				"access-control-allow-origin": env.ORIGIN,
				"access-control-max-age": "31536000",
			},
		});
	}

	const url: URL = new URL(request.url);
	const validation: ReadonlyDeep<PatreonStateValidation> =
		getPatreonStateValidation(url.searchParams.get("state"));

	if ("errorCode" in validation) {
		return createPatreonRedirectResponse(
			env,
			validation.returnPath,
			validation.errorCode,
		);
	}

	const csrfErrorCode: ErrorCode | null = getCsrfErrorCode(
		validation.sessionId,
		request.headers.get("cookie"),
	);

	if (csrfErrorCode !== null) {
		return createPatreonRedirectResponse(
			env,
			validation.returnPath,
			csrfErrorCode,
		);
	}

	const code: null | string = url.searchParams.get("code");
	if (code === null || code.length === 0) {
		return createPatreonRedirectResponse(
			env,
			validation.returnPath,
			ErrorCode.PatreonCodeMissing,
		);
	}

	const accessToken: ReadonlyDeep<PatreonAccessToken> =
		await getPatreonAccessToken(env, code);

	if ("errorCode" in accessToken) {
		return createPatreonRedirectResponse(
			env,
			validation.returnPath,
			accessToken.errorCode,
		);
	}

	const identityId: string = await getPatreonIdentityId(
		env,
		accessToken.accessToken,
	);

	const userId: number | null = await toUserId(
		env,
		PATREON_PROVIDER_ID,
		identityId,
	);

	const resolvedUserId: number =
		userId ?? (await createUserId(env, identityId));

	const token: string = await createToken(env, resolvedUserId);

	return createPatreonRedirectResponse(
		env,
		validation.returnPath,
		null,
		token,
	);
}
