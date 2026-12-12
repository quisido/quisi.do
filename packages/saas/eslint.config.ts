import reactCompiler from 'eslint-plugin-react-compiler';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from 'eslint-plugin-react-refresh';
import {
  AGENT_LINTER_OPTIONS,
  AGENT_TYPESCRIPT_RULES,
  CONFIG as DEFAULT_CONFIG,
} from 'quactory/eslint-config';
import { defineESLintConfig, type ESLintConfig } from 'quisido';

const CONFIG: readonly ESLintConfig[] = [
  ...DEFAULT_CONFIG,

  ...defineESLintConfig(
  // TypeScript
  { files: ['**/*.ts', '**/*.tsx'], rules: { 'no-ternary': 'off' } },

  // Configuration files
  { files: ['*.config.ts'], rules: { 'import-x/no-nodejs-modules': 'off' } },

  // NodeJS
  {
    files: ['scripts/**/*.js'],
    languageOptions: { globals: { process: 'readonly' } },
  },

  // Plugins: react-compiler, react-hooks, react-refresh
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {
      'react-compiler': reactCompiler,
      'react-hooks': { ...reactHooks, configs: {} },
      'react-refresh': reactRefreshPlugin,
    },
    rules: {
      'react-compiler/react-compiler': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-refresh/only-export-components': 'error',
    },
  },

  // Playwright
  {
    files: ['**/*.e2e.ts', 'test/e2e.ts'],
    rules: {
      'react-compiler/react-compiler': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react-hooks/rules-of-hooks': 'off',
      'react-refresh/only-export-components': 'off',
    },
  },

  // Scripts
  { files: ['scripts/**'], rules: { 'import-x/no-nodejs-modules': 'off' } },

  // Design Systems
  {
    files: ['src/design-systems/**/*.ts', 'src/design-systems/**/*.tsx'],
    ignores: [
      'src/design-systems/core/**',
      'src/design-systems/core-test/**',
      'src/design-systems/template/**',
    ],
    linterOptions: AGENT_LINTER_OPTIONS,
    rules: {
      ...AGENT_TYPESCRIPT_RULES,
      'import-x/avoid-barrel-files': 'off',
      'import-x/exports-last': 'off',
      'import-x/no-relative-parent-imports': 'off',
      'react-compiler/react-compiler': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-refresh/only-export-components': 'error',
    },
    settings: {
      immutability: {
        overrides: [
          // lib
          {
            to: 'Immutable',
            type: {
              from: 'lib',
              name: [
                'Iterable<React.ReactNode>',
                'Promise',
                'ReadonlyArray',
                'ReadonlyMap',
                'ReadonlySet',
              ],
            },
          },
          {
            to: 'Immutable',
            type: { from: 'lib', pattern: /^HTML[A-Za-z]*Element$/u },
          },
          // core design-system prop and data types are declared readonly
          {
            to: 'Immutable',
            type: {
              from: 'file',
              path: './src/design-systems/core/*-props.ts',
              pattern: /.+/u,
            },
          },
          // package: @types/react
          {
            to: 'Immutable',
            type: {
              from: 'package',
              name: [
                'React.AnimationEvent',
                'React.AriaAttributes',
                'React.ChangeEvent',
                'React.ClipboardEvent',
                'React.CompositionEvent',
                'React.DragEvent',
                'React.FocusEvent',
                'React.FormEvent',
                'React.HTMLAttributes',
                'React.InvalidEvent',
                'React.KeyboardEvent',
                'React.MouseEvent',
                'React.ReactElement',
                'React.ReactNode',
                'React.ReactPortal',
                'React.RefObject',
                'React.SelectEvent',
                'React.SyntheticEvent',
                'React.SubmitEvent',
                'React.TouchEvent',
                'React.TransitionEvent',
                'React.UIEvent',
                'React.WheelEvent',
              ],
              package: '@types/react',
            },
          },
        ],
      },
    },
  },
)
];

export default CONFIG;
