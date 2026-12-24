import { readFile } from 'node:fs/promises';

import { assert, describe, expect, it } from 'vitest';
import { parseJsonc } from '../src/parse-jsonc.js';

const isJsoncFileAssociation = ([, value]: readonly [string, unknown]): boolean => value === 'jsonc';
const toKey = ([key]: readonly [string, unknown]): string => key;

const SETTINGS_JSON_URL = new URL('settings.json', import.meta.url);

// eslint-disable-next-line security/detect-non-literal-fs-filename -- It's as literal as it can get.
const settingsStr: string = await readFile(SETTINGS_JSON_URL, 'utf-8');
const settings: unknown = parseJsonc(settingsStr);
assert(typeof settings === 'object' && settings !== null, 'Expected VS Code settings to be an object.');

describe('.vscode/settings.json', (): void => {
  it('should match JSONC `files.associations` to `json.schemas`', (): void => {
    assert('files.associations' in settings, 'Expected VS Code to have a "files.associations" setting.');
    assert(
      typeof settings['files.associations'] === 'object' && settings['files.associations'] !== null,
      'Expected VS Code "files.associations" setting to be an object.',
    );

    const filesAssociations: ReadonlyArray<[string, unknown]> = Object.entries(settings['files.associations']);
    const jsoncFiles: readonly string[] = filesAssociations.filter(isJsoncFileAssociation).map(toKey);
    assert('json.schemas' in settings, 'Expected VS Code to have a "json.schemas" setting.');

    expect(settings['json.schemas']).toContainEqual(expect.objectContaining({ fileMatch: jsoncFiles }));
  });
});
