import { defineESLintConfig, type ESLintConfig } from 'quisido';

const CONFIG: readonly ESLintConfig[] = defineESLintConfig(
  // Configuration files
  { files: ['eslint.config.ts', 'prettier.config.ts'], rules: { 'import-x/no-unused-modules': 'off' } },
);

export default CONFIG;
