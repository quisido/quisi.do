import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  { ignores: ['.cache/**', '.tests/**', 'dist/**', 'packages/**'] },
  ...DEFAULT_CONFIG,
  { files: ['scripts/*.ts'], rules: { 'import-x/no-unused-modules': 'off' } },
];

export default CONFIG;
