import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from './src/eslint-config/index.js';

const CONFIG: ReadonlyArray<Readonly<ConfigObject>> = [
  { ignores: ['out/'] },

  ...DEFAULT_CONFIG,

  // Entry files
  {
    files: [
      'src/dependency-cruiser/index.ts',
      'src/eslint-config/index.ts',
      'src/markdownlint-cli2/index.ts',
      'src/prettier-config/index.ts',
    ],
    rules: { 'import-x/avoid-barrel-files': 'off', 'import-x/no-default-export': 'off' },
  },
];

export default CONFIG;
