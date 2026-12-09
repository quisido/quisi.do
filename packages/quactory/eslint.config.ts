import type { ConfigObject } from 'eslint/config';
import {
  JSON_CONFIG,
  JSONC_CONFIG,
  HUMAN_TYPESCRIPT_CONFIG,
  TYPESCRIPT_DEFINITION_CONFIG,
} from './eslint-config/index.js';
import { assert } from './assert.js';

assert(
  Array.isArray(JSON_CONFIG.ignores),
  'Expected JSON config ignores to be an array.',
);

assert(
  Array.isArray(JSONC_CONFIG.files),
  'Expected JSONC config files to be an array.',
);

const CONFIG: readonly ConfigObject[] = [
  { ...JSON_CONFIG, ignores: [...JSON_CONFIG.ignores, 'tsconfig.build.json'] },
  { ...JSONC_CONFIG, files: [...JSONC_CONFIG.files, 'tsconfig.build.json'] },
  HUMAN_TYPESCRIPT_CONFIG,
  TYPESCRIPT_DEFINITION_CONFIG,
  { ignores: ['**/*.d.ts', '**/*.d.ts.map', '**/*.js', '**/*.js.map'] },
  { files: ['**/*.ts'], rules: { 'import-x/avoid-barrel-files': 'off' } },
];

export default CONFIG;
