export {
  defineESLintConfig,
  DEFAULT_CONFIGS as ESLINT_CONFIG,
  type Config as ESLintConfig,
} from './features/eslint-config/index.js';
export { default as defineVitestConfig } from './features/vitest/define-vitest-config.js';
export type { default as VitestConfig } from './features/vitest/quisido-user-config.js';
