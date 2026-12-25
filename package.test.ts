import { describe, expect, it } from 'vitest';
import { execute } from './src/execute.js';
import type { PackageJson } from './types/package-json.js';

// eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unsafe-type-assertion -- Safe to infer.
const workspaces: readonly PackageJson[] = JSON.parse(
  await execute('npm', 'query', '.workspace'),
) as readonly PackageJson[];

describe('package.json', (): void => {
  describe('workspaces', (): void => {
    describe.each(workspaces)('%.name', (workspace: PackageJson): void => {
      it('has a funding field', (): void => {
        expect(workspace.funding).toEqual({ type: 'individual', url: 'https://github.com/sponsors/quisido' });
      });
    });
  });
});
