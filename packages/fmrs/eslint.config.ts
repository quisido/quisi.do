import type { ConfigObject } from 'eslint/config';
import { CONFIG as DEFAULT_CONFIG } from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  ...DEFAULT_CONFIG,

  // Entry files
  {
    files: ['src/index.ts'],
    rules: {
      // The barrel is the package's public API surface by design.
      'import-x/avoid-barrel-files': 'off',
      'import-x/group-exports': 'off',
      'import-x/no-unused-modules': 'off',
    },
  },

  // `fmrs` is a library of single-helper modules whose public API is the default export (see AGENTS.md).
  { files: ['src/**/*.ts'], rules: { 'import-x/no-default-export': 'off' } },

  // `mapEntriesToRecord` accumulates into a mutable record on purpose; see its JSDoc.
  {
    files: ['src/map-entries-to-record.ts'],
    rules: { 'functional/immutable-data': 'off', 'functional/prefer-immutable-types': 'off' },
  },
];

export default CONFIG;
