import type { ConfigObject } from 'eslint/config';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import reactCompiler from 'eslint-plugin-react-compiler';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from 'eslint-plugin-react-refresh';
import { assert } from 'quactory/assert';
import {
  AGENT_LINTER_OPTIONS,
  AGENT_TYPESCRIPT_RULES,
  CONFIG as DEFAULT_CONFIG,
} from 'quactory/eslint-config';

const CONFIG: readonly ConfigObject[] = [
  { ignores: ['_site/', '.cache/', '.tests/', 'hintrc.*.json'] },

  jsxA11yPlugin.flatConfigs.strict,
  {
    plugins: {
      'react-compiler': reactCompiler,
      'react-hooks': { ...reactHooks, configs: {} },
      'react-refresh': reactRefreshPlugin,
    },
  },

  ...DEFAULT_CONFIG.map((config) => {
    switch (config.language) {
      case 'json/json': {
        assert(
          config.ignores !== undefined,
          'Expected JSON config to ignore files.',
        );
        return { ignores: [...config.ignores, '**/hintrc.*.json'], ...config };
      }
      case 'json/jsonc': {
        assert(
          config.files !== undefined,
          'Expected JSONC config to include files.',
        );
        return { files: [...config.files, '**/hintrc.*.json'], ...config };
      }
      case undefined:
      default:
        return config;
    }
  }),

  // TypeScript
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      // Temporarily disabled
      '@typescript-eslint/consistent-type-assertions': 'off',
      '@typescript-eslint/no-unsafe-type-assertion': 'off',
      '@typescript-eslint/strict-boolean-expressions': 'off',
      'eslint-comments/require-description': 'off',
      'functional/immutable-data': 'off',
      'functional/no-let': 'off',
      'functional/prefer-immutable-types': 'off',
      'import-x/avoid-barrel-files': 'off',
      'import-x/group-exports': 'off',
      'import-x/no-default-export': 'off',
      'max-lines-per-function': 'off',
      'security/detect-non-literal-fs-filename': 'off',
      'security/detect-object-injection': 'off',
      'sonarjs/assertions-in-tests': 'off',
      'sonarjs/cognitive-complexity': 'off',
      'sonarjs/different-types-comparison': 'off',
      'sonarjs/no-built-in-override': 'off',
      'sonarjs/no-duplicated-branches': 'off',
      'sonarjs/no-ignored-exceptions': 'off',
      'sonarjs/no-small-switch': 'off',
      'sonarjs/no-undefined-assignment': 'off',
      'sonarjs/parameterized-tests': 'off',
      'sonarjs/pseudo-random': 'off',
      'sonarjs/unused-named-groups': 'off',
      'vitest/expect-expect': 'off',
      'vitest/require-to-throw-message': 'off',
    },
  },

  // Configuration files
  { files: ['*.config.ts'], rules: { 'import-x/no-nodejs-modules': 'off' } },

  // NodeJS
  {
    files: ['scripts/**/*.js'],
    languageOptions: { globals: { process: 'readonly' } },
  },

  // JSX
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      'jsx-a11y/anchor-ambiguous-text': 'error',
      'jsx-a11y/aria-role': [
        'error',
        // ARIA 1.3 roles
        { allowedInvalidRoles: ['comment', 'image', 'suggestion'] },
      ],
      'jsx-a11y/no-redundant-roles': 'off',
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
    // React Aria moves focus into the modal or test scope on mount.
    files: [
      'src/design-systems/*/{alert-dialog,dialog}.tsx',
      'src/design-systems/core-test/render-wrapper.tsx',
    ],
    rules: { 'jsx-a11y/no-autofocus': ['error', { ignoreNonDOM: true }] },
  },
  {
    // Feed articles and explicitly tabbable standalone articles accept focus.
    files: ['src/design-systems/*/{article,feed}.tsx'],
    rules: {
      'jsx-a11y/no-noninteractive-tabindex': ['error', { tags: ['article'] }],
    },
  },
  {
    // https://www.w3.org/WAI/ARIA/apg/patterns/feed/
    files: ['src/design-systems/*/feed.tsx'],
    rules: {
      'jsx-a11y/no-noninteractive-element-interactions': [
        'error',
        { article: ['onFocus'], section: ['onKeyDown'] },
      ],
    },
  },
  {
    // A focusable separator is a widget. https://w3c.github.io/aria/#separator
    files: ['src/design-systems/*/separator-widget.tsx'],
    rules: {
      'jsx-a11y/no-noninteractive-element-interactions': [
        'error',
        { div: ['onKeyDown'], hr: ['onKeyDown'] },
      ],
    },
  },
  {
    files: ['src/design-systems/*/{grid,tree-grid}.tsx'],
    rules: {
      'jsx-a11y/no-noninteractive-element-to-interactive-role': [
        'error',
        { table: ['grid', 'treegrid'] },
      ],
    },
  },
  {
    files: ['src/design-systems/*/menu.tsx'],
    rules: {
      'jsx-a11y/no-noninteractive-element-to-interactive-role': [
        'error',
        { li: ['menuitem'], ul: ['menu'] },
      ],
    },
  },
  {
    files: [
      'src/design-systems/template/combobox.tsx',
      'src/design-systems/template/combobox-parts.tsx',
      'src/design-systems/memphis/combobox-parts.tsx',
    ],
    rules: {
      /*
       * The input handles Enter for the active option via
       * aria-activedescendant. This rule only checks for a key handler on the
       * clicked element.
       */
      'jsx-a11y/click-events-have-key-events': 'off',
      'jsx-a11y/no-noninteractive-element-to-interactive-role': [
        'error',
        { li: ['option'], ul: ['listbox'] },
      ],
    },
  },
  {
    files: ['src/design-systems/memphis/{search-box,slider,text-box}.tsx'],
    rules: {
      'jsx-a11y/label-has-associated-control': [
        'error',
        { controlComponents: ['Field', 'SliderInput'], depth: 3 },
      ],
    },
  },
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
      'import-x/no-relative-parent-imports': 'off',

      // Temporarily disabled until core props are ReadonlyDeep.
      'functional/prefer-immutable-types': 'off',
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
];

export default CONFIG;
