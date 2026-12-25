import { readFile } from 'node:fs/promises';

import { assert, describe, expect, it } from 'vitest';
import { parseJsonc } from '../src/parse-jsonc.js';
import settings from './settings.json' with { type: 'json' };

const VSCODE_MCP_URL = new URL('../.vscode/mcp.json', import.meta.url);

// eslint-disable-next-line security/detect-non-literal-fs-filename -- It's as literal as it can get.
const vsCodeMcpStr: string = await readFile(VSCODE_MCP_URL, 'utf-8');
const vsCodeMcp: unknown = parseJsonc(vsCodeMcpStr);
assert(
  typeof vsCodeMcp === 'object' && vsCodeMcp !== null && 'servers' in vsCodeMcp,
  'Expected VS Code MCP JSON to have a "servers" property',
);

describe('.gemini/settings.json', (): void => {
  describe('mcpServers', (): void => {
    it('should match the VS Code MCP servers', (): void => {
      expect(settings.mcpServers).toEqual(vsCodeMcp.servers);
    });
  });
});
