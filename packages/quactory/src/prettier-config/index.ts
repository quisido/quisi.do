import type { Config } from 'prettier';
import { JSONC_PATHS } from '../shared/jsonc-paths.js';

const CONFIG: Readonly<Config> = {
  objectWrap: 'collapse',
  overrides: [{ files: [...JSONC_PATHS], options: { parser: 'jsonc' } }],
  proseWrap: 'always',
  singleQuote: true,
};

export default CONFIG;
