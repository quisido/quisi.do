import { type Dirent } from 'node:fs';

import { describe, expect, it } from 'vitest';
import type PackageJson from './types/package-json.js';
import describeWorkspaces from './utils/describe-workspaces.js';
import mapDirectoryToPackageJson from './utils/map-directory-to-package-json.js';

describeWorkspaces(async (dirent: Dirent): Promise<void> => {
  const packageJson: PackageJson = await mapDirectoryToPackageJson(dirent);

  describe('package.json', (): void => {
    it('should contain a funding field', (): void => {
      expect(packageJson.funding).toEqual({
        type: 'individual',
        url: 'https://github.com/sponsors/quisido',
      });
    });
  });
});
