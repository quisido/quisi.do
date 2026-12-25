import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  ...DEFAULT_CONFIG,

  // Entry files
  {
    files: ['src/index.ts'],
    rules: {
      'import-x/avoid-barrel-files': 'off',
      'import-x/group-exports': 'off',
      'import-x/no-unused-modules': 'off',
    },
  },

  // `mapEntriesToRecord` accumulates into a mutable record on purpose; see its JSDoc.
  {
    files: ['src/map-entries-to-record.ts'],
    rules: { 'functional/immutable-data': 'off', 'functional/prefer-immutable-types': 'off' },
  },
];

export default CONFIG;
