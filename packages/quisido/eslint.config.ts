import { type Config, defineESLintConfig } from './src/features/eslint-config/index.js';

const CONFIG: readonly Config[] = defineESLintConfig(
  { rules: { 'import-x/no-nodejs-modules': 'off' } },

  // Configuration files
  { files: ['eslint.config.ts', 'prettier.config.ts'], rules: { 'import-x/no-unused-modules': 'off' } },
);

export default CONFIG;
