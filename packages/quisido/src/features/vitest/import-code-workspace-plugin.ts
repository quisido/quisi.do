import type { Plugin } from 'vitest/config';

export const IMPORT_CODE_WORKSPACE_PLUGIN: Readonly<Plugin> = {
  enforce: 'pre',
  name: '@quisido/import-code-workspace',
  transform(code: string, id: string): string | undefined {
    if (!id.endsWith('.code-workspace')) {
      return;
    }

    return `export default ${code};`;
  },
};
