import type { ConfigObject } from 'eslint/config';
import { assert } from './src/assert.js';
import { CONFIG as DEFAULT_CONFIG } from './src/eslint-config/index.js';

const CONFIG: ReadonlyArray<Readonly<ConfigObject>> = [
  { ignores: ['out/'] },

  ...DEFAULT_CONFIG.map((config: Readonly<ConfigObject>): Readonly<ConfigObject> => {
    switch (config.language) {
      case 'json/json': {
        return {
          ...config,
          ignores: [
            ...(Array.isArray(config.ignores) ? config.ignores : []),
            'src/typescript/config.json',
            'tsconfig.build.json',
          ],
        };
      }

      case 'json/jsonc': {
        assert(Array.isArray(config.files), 'Expected JSONC config to include a file array.');

        return { ...config, files: [...config.files, 'src/typescript/config.json', 'tsconfig.build.json'] };
      }

      case undefined:
      default:
        return config;
    }
  }),

  // Dependency Cruiser
  {
    files: ['src/dependency-cruiser/index.ts'],
    rules: { 'import-x/avoid-barrel-files': 'off', 'import-x/no-default-export': 'off' },
  },

  // ESLint config
  { files: ['src/eslint-config/index.ts'], rules: { 'import-x/avoid-barrel-files': 'off' } },
];

export default CONFIG;
