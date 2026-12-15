import { logInfo } from '#lib/log.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

const MAX_LOGGED_FIELD_LENGTH: number = 200;

function rejectRequest(
  method: string,
  pathname: string,
  response: ReadonlyDeep<Response>,
): ReadonlyDeep<Response> {
  logInfo(
    JSON.stringify({
      method: method.slice(0, MAX_LOGGED_FIELD_LENGTH),
      pathname: pathname.slice(0, MAX_LOGGED_FIELD_LENGTH),
      status: response.status,
    }),
  );

  return response;
}

export { rejectRequest };
