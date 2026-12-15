// eslint-disable-next-line import-x/no-nodejs-modules
import { readFile } from 'node:fs/promises';

import { assert, describe, expect, it } from 'vitest';
import parseJsonc from '../utils/parse-jsonc.js';

const isJsoncFileAssociation = ([, value]: readonly [
  string,
  unknown,
]): boolean => value === 'jsonc';

const toKey = ([key]: readonly [string, unknown]): string => key;

const settingsStr: string = (
  await readFile(new URL('settings.json', import.meta.url))
).toString();
const settings: unknown = parseJsonc(settingsStr);
assert(typeof settings === 'object' && settings !== null);

describe('.vscode/settings.json', (): void => {
  it('should match JSONC `files.associations` to `json.schemas`', (): void => {
    assert('files.associations' in settings);
    assert(
      typeof settings['files.associations'] === 'object' &&
        settings['files.associations'] !== null,
    );
    const filesAssociations: readonly [string, unknown][] = Object.entries(
      settings['files.associations'],
    );

    const jsoncFiles: readonly string[] = filesAssociations
      .filter(isJsoncFileAssociation)
      .map(toKey);
    assert('json.schemas' in settings);
    expect(settings['json.schemas']).toContainEqual(
      expect.objectContaining({ fileMatch: jsoncFiles }),
    );
  });
});
