import { readFile } from 'node:fs/promises';

import { assert, describe, expect, it } from 'vitest';
import parseJsonc from '../utils/parse-jsonc.js';
import settings from './settings.json' with { type: 'json' };

const vsCodeMcpStr: string = await readFile(new URL('../.vscode/mcp.json', import.meta.url), 'utf-8');
const vsCodeMcp: unknown = parseJsonc(vsCodeMcpStr);
assert(typeof vsCodeMcp === 'object' && vsCodeMcp !== null && 'servers' in vsCodeMcp);

describe('.gemini/settings.json', (): void => {
  describe('mcpServers', (): void => {
    it('should match the VS Code MCP servers', (): void => {
      expect(settings.mcpServers).toEqual(vsCodeMcp.servers);
    });
  });
});
