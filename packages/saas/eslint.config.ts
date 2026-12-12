import { type Plugin } from '@eslint/core';
import reactCompiler from 'eslint-plugin-react-compiler';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from 'eslint-plugin-react-refresh';
import { assert } from 'quactory/assert';
import {
  AGENT_TYPESCRIPT_CONFIG,
  preferImmutableTypesOptions,
} from 'quactory/eslint-config';
import { defineESLintConfig, type ESLintConfig } from 'quisido';

const AGENT_TYPESCRIPT_PLUGINS: Record<string, Plugin> | undefined =
  AGENT_TYPESCRIPT_CONFIG.plugins;

assert(
  AGENT_TYPESCRIPT_PLUGINS !== undefined,
  'Missing TypeScript plugins from agent configuration.',
);

// This plugin is already defined by `quisido`.
delete AGENT_TYPESCRIPT_PLUGINS['@typescript-eslint'];

const CONFIG: readonly ESLintConfig[] = defineESLintConfig(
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
    ...AGENT_TYPESCRIPT_CONFIG,
    files: ['src/design-systems/**/*.ts', 'src/design-systems/**/*.tsx'],
    ignores: [
      'src/design-systems/core/**',
      'src/design-systems/core-test/**',
      'src/design-systems/template/**',
    ],
    plugins: AGENT_TYPESCRIPT_PLUGINS,
    rules: {
      ...AGENT_TYPESCRIPT_CONFIG.rules,
      'functional/prefer-immutable-types': [
        'error',
        {
          ...preferImmutableTypesOptions('Immutable'),
          ignoreTypePattern: [
            'Props(<|$)',
            '(FeedArticle|GridCell|GridRow|ListItem|ListBoxOption|MenuItem|TableCell|TableRow|TreeGridCell|TreeGridRow|TreeGroup|TreeItem)(<|$|[,)>])',
            "(GridRef|Radio|TreeGridBounds|TreeGridTarget|selected)(<|\\[|')",
          ],
        },
      ],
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
);

export default CONFIG;
