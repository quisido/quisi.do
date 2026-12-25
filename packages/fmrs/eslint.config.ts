import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  ...DEFAULT_CONFIG,

  // Entry files
  { files: ['src/index.ts'], rules: { 'import-x/no-unused-modules': 'off' } },
];

export default CONFIG;
