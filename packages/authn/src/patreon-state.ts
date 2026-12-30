import { isObjectRecord } from './is-object-record.js';

import { assert } from '#lib/assert.js';
import { ErrorCode } from '#lib/error-code.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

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

export type PatreonStateValidation = PatreonStateError | PatreonStateSuccess;

interface PatreonStateParseError {
  readonly errorCode: ErrorCode;
}

interface PatreonStateParseSuccess {
  readonly state: unknown;
}

type PatreonStateParse = PatreonStateParseError | PatreonStateParseSuccess;

const DEFAULT_RETURN_PATH: string = '/';

const MAX_PATREON_STATE_FIELD_LENGTH: number = 2_048;

const PERCENT_ENCODED_CONTROL_CHARACTER_PATTERN: RegExp = /%(?:0[0-9a-f]|1[0-9a-f]|7f)/iu;

const RETURN_PATH_PATTERN: RegExp = /^\/(?!\/)[\x21\x22\x24-\x5b\x5d-\x7e]*$/u;

const SESSION_ID_COOKIE_NAME: string = '__Secure-Session-ID';

const PATREON_STATE_FIELD_ERROR_CODES: ReadonlyDeep<
  Record<PatreonStateField, Record<'missing' | 'invalid', ErrorCode>>
> = {
  returnPath: { invalid: ErrorCode.PatreonStateReturnPathInvalid, missing: ErrorCode.PatreonStateReturnPathMissing },
  sessionId: { invalid: ErrorCode.PatreonStateSessionIdInvalid, missing: ErrorCode.PatreonStateSessionIdMissing },
};

const PATREON_CSRF_ERROR_CODES: ReadonlyDeep<Record<string, ErrorCode | null>> = {
  false: ErrorCode.PatreonCsrfInvalid,
  true: null,
};

const isPatreonReturnPath = (value: string): boolean =>
  RETURN_PATH_PATTERN.test(value) && !PERCENT_ENCODED_CONTROL_CHARACTER_PATTERN.test(value);

const isPatreonStateFieldValue = (field: PatreonStateField, value: string): boolean =>
  value.length > 0 &&
  value.length <= MAX_PATREON_STATE_FIELD_LENGTH &&
  (field !== 'returnPath' || isPatreonReturnPath(value));

const isPatreonStateFieldString = (field: PatreonStateField, value: unknown): value is string =>
  typeof value === 'string' && isPatreonStateFieldValue(field, value);

const getPatreonStateFieldErrorCode = (field: PatreonStateField, value: unknown): ErrorCode | null => {
  const errorCodes: ReadonlyDeep<Record<'missing' | 'invalid', ErrorCode>> =
    field === 'returnPath' ? PATREON_STATE_FIELD_ERROR_CODES.returnPath : PATREON_STATE_FIELD_ERROR_CODES.sessionId;

  if (value === undefined) {
    return errorCodes.missing;
  }

  if (field === 'sessionId' && value === '') {
    return ErrorCode.PatreonStateSessionIdEmpty;
  }

  return isPatreonStateFieldString(field, value) ? null : errorCodes.invalid;
};

const parsePatreonState = (state: string): ReadonlyDeep<PatreonStateParse> => {
  try {
    return { state: JSON.parse(state) };
  } catch {
    return { errorCode: ErrorCode.PatreonStateNonJson };
  }
};

const validatePatreonState = (stateValue: ReadonlyDeep<PatreonState>): ReadonlyDeep<PatreonStateValidation> => {
  const returnPath: string = isPatreonStateFieldString('returnPath', stateValue.returnPath)
    ? stateValue.returnPath
    : DEFAULT_RETURN_PATH;

  const returnPathErrorCode: ErrorCode | null = getPatreonStateFieldErrorCode('returnPath', stateValue.returnPath);

  const sessionIdErrorCode: ErrorCode | null = getPatreonStateFieldErrorCode('sessionId', stateValue.sessionId);

  const errorCode: ErrorCode | null = returnPathErrorCode ?? sessionIdErrorCode;

  if (errorCode !== null) {
    return { errorCode, returnPath };
  }

  assert(isPatreonStateFieldString('sessionId', stateValue.sessionId), 'Expected a valid Patreon state session ID.');

  return { returnPath, sessionId: stateValue.sessionId };
};

const getPatreonStateValidation = (state: null | string): ReadonlyDeep<PatreonStateValidation> => {
  if (state === null) {
    return { errorCode: ErrorCode.PatreonStateMissing, returnPath: DEFAULT_RETURN_PATH };
  }

  const parse: ReadonlyDeep<PatreonStateParse> = parsePatreonState(state);

  if ('errorCode' in parse) {
    return { errorCode: parse.errorCode, returnPath: DEFAULT_RETURN_PATH };
  }

  if (!isObjectRecord(parse.state)) {
    return { errorCode: ErrorCode.PatreonStateNonRecord, returnPath: DEFAULT_RETURN_PATH };
  }

  return validatePatreonState(parse.state);
};

const getCsrfErrorCode = (sessionId: string, cookieHeader: null | string): ErrorCode | null => {
  const sessionIdCookieValues: string =
    cookieHeader
      ?.split(';')
      .map((cookiePair: string): string => cookiePair.trim())
      .filter((cookiePair: string): boolean => cookiePair.startsWith(`${SESSION_ID_COOKIE_NAME}=`))
      .map((cookiePair: string): string => cookiePair.slice(SESSION_ID_COOKIE_NAME.length + 1))
      .filter((cookieValue: string): boolean => cookieValue.length > 0)
      .join(';') ?? '';

  if (sessionIdCookieValues.length === 0) {
    return ErrorCode.PatreonCsrfMissing;
  }

  const csrfErrorCode: ErrorCode | null | undefined =
    PATREON_CSRF_ERROR_CODES[
      String(sessionIdCookieValues.split(';').every((cookieValue: string): boolean => cookieValue === sessionId))
    ];

  assert(csrfErrorCode !== undefined, 'Expected a Patreon CSRF error code.');

  return csrfErrorCode;
};

export { getCsrfErrorCode, getPatreonStateValidation, MAX_PATREON_STATE_FIELD_LENGTH };
