import type { Config } from 'prettier';

const CONFIG: Readonly<Config> = {
  objectWrap: 'collapse',
  overrides: [{ files: ['.vscode/*.json', 'tsconfig.*.json'], options: { parser: 'jsonc' } }],
  proseWrap: 'always',
  singleQuote: true,
};

export default CONFIG;
