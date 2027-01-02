import { readFile } from 'node:fs/promises';

import { debug } from './debug.js';
import { stringify } from './stringify.js';

// eslint-disable-next-line functional/prefer-immutable-types -- Deliberately mutable.
const CACHE = new Map<string, Readonly<Record<string, unknown>>>();

const isValidJson = (json: unknown): json is Record<string, unknown> =>
  typeof json === 'object' && json !== null && !Array.isArray(json);

export async function parseJsonFile(path: string): Promise<Record<string, unknown>> {
  const cached: Readonly<Record<string, unknown>> | undefined = CACHE.get(path);
  if (cached !== undefined) {
    return cached;
  }

  try {
    // eslint-disable-next-line security/detect-non-literal-fs-filename -- This is only called by the library author.
    const json: unknown = JSON.parse(await readFile(path, 'utf8'));

    if (isValidJson(json)) {
      // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
      CACHE.set(path, json);
      return json;
    }

    debug(`Invalid JSON file @ ${path}`);
    // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
    CACHE.set(path, {});
    return {};
  } catch (err: unknown) {
    debug(`Invalid JSON file @ ${path}: ${stringify(err)}`);
    // eslint-disable-next-line functional/immutable-data -- Deliberately mutable.
    CACHE.set(path, {});
    return {};
  }
}
