import { readFile } from 'node:fs/promises';

import { assert, describe, expect, it } from 'vitest';
import { parseJsonc } from './src/parse-jsonc.js';

const shouldMatchVSCodeSettings = ([key]: readonly [string, unknown]): boolean => key !== 'files.exclude';

const codeWorkspaceBuffer: Buffer = await readFile('quisido.code-workspace');
const codeWorkspace: unknown = parseJsonc(codeWorkspaceBuffer.toString());
const vsCodeSettingsBuffer: Buffer = await readFile('.vscode/settings.json');
const vsCodeSettings: unknown = parseJsonc(vsCodeSettingsBuffer.toString());

assert(typeof codeWorkspace === 'object' && codeWorkspace !== null, 'Expected Code Workspace to be an object.');

describe('Code Workspace', (): void => {
  describe('settings', (): void => {
    assert('settings' in codeWorkspace, 'Expected Code Workspace to have a "settings" property.');

    const { settings } = codeWorkspace;
    assert(typeof settings === 'object' && settings !== null, 'Expected Code Workspace "settings" to be an object.');

    it.each(Object.entries(settings).filter(shouldMatchVSCodeSettings))(
      'matches VS Code\'s "%s" setting',
      (key: string, value: unknown): void => {
        expect(vsCodeSettings).toHaveProperty([key], value);
      },
    );
  });
});
