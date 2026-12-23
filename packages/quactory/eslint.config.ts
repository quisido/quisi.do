import type { ConfigObject } from 'eslint/config';
import { assert } from './assert.js';
import { CONFIG as DEFAULT_CONFIG } from './eslint-config/index.js';

const CONFIG: ReadonlyArray<Readonly<ConfigObject>> = [
  // Build artifacts
  {
    ignores: ['**/*.d.ts', '!eslint-config/eslint-plugin-no-comments.d.ts', '**/*.d.ts.map', '**/*.js', '**/*.js.map'],
  },

  ...DEFAULT_CONFIG.map((config: Readonly<ConfigObject>): Readonly<ConfigObject> => {
    switch (config.language) {
      case 'json/json': {
        return {
          ...config,
          ignores: [...(Array.isArray(config.ignores) ? config.ignores : []), 'tsconfig.build.json'],
        };
      }

      case 'json/jsonc': {
        assert(Array.isArray(config.files), 'Expected JSONC config to include a file array.');

        return { ...config, files: [...config.files, 'tsconfig.build.json'] };
      }

      case undefined:
      default:
        return config;
    }
  }),

  // Dependency Cruiser
  {
    files: ['dependency-cruiser/index.ts'],
    rules: { 'import-x/avoid-barrel-files': 'off', 'import-x/no-default-export': 'off' },
  },

  // ESLint config
  { files: ['eslint-config/index.ts'], rules: { 'import-x/avoid-barrel-files': 'off' } },
];

export default CONFIG;
