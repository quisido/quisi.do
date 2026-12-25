import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  { ignores: ['.cache/', '.tests/'] },

  ...DEFAULT_CONFIG.map((config: Readonly<ConfigObject>): Readonly<ConfigObject> => {
    switch (config.language) {
      case 'json/json': {
        return { ...config, ignores: [...(config.ignores ?? []), 'tsconfig.build.json'] };
      }

      case 'json/jsonc': {
        return { ...config, files: [...(config.files ?? []), 'tsconfig.build.json'] };
      }

      case undefined:
      default:
        return config;
    }
  }),
];

export default CONFIG;
