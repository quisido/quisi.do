import type { RulesConfig } from '@eslint/core';
import { RESTRICTED_PROPERTIES } from './restricted-properties.js';
import { RESTRICTED_SYNTAX } from './restricted-syntax.js';

/**
 * The "agent config" is an ESLint configuration for files owned by coding
 * agents. It should optimize for code accuracy, maintainability, and security.
 */
export const AGENT_TYPESCRIPT_RULES: Readonly<RulesConfig> = {
  // This is only a warning, because it is fixable but should not block.
  '@stylistic/padded-blocks': ['warn', 'never'],
  complexity: 'error',
  'eslint-comments/no-restricted-disable': ['error', '*'],
  'eslint-comments/no-use': 'error',
  'import-x/no-extraneous-dependencies': ['error', { devDependencies: false }],
  'max-depth': 'error', // 4
  'max-lines': 'error', // 300
  'max-lines-per-function': 'error', // 50
  'max-nested-callbacks': 'error', // 10
  'max-params': ['error', { countThis: 'never' }], // 3
  'max-statements': 'error', // 10
  'no-await-in-loop': 'error',
  'no-comments/disallowComments': ['error', { allow: [] }],
  'no-console': 'error',
  'no-inline-comments': 'error',
  'no-magic-numbers': [
    'error',
    {
      ignore: [-1, 0, 1],
      ignoreEnums: true,
      ignoreNumericLiteralTypes: true,
      ignoreReadonlyClassProperties: true,
      ignoreTypeIndexes: true,
    },
  ],
  'no-restricted-properties': ['error', ...RESTRICTED_PROPERTIES],
  'no-restricted-syntax': ['error', ...RESTRICTED_SYNTAX],
  'sonarjs/cognitive-complexity': 'error',
  'sonarjs/cyclomatic-complexity': 'error',
  'sonarjs/expression-complexity': 'error',
  'sonarjs/max-lines': 'error',
  'sonarjs/max-lines-per-function': 'error',
  'sonarjs/nested-control-flow': 'error',
  'sonarjs/no-commented-code': 'error',
  'sonarjs/no-sonar-comments': 'error',
  'sonarjs/no-wildcard-import': 'error',

  'functional/prefer-immutable-types': [
    'error',
    {
      enforcement: 'ReadonlyDeep',
      ignoreClasses: false,
      ignoreInferredTypes: false,
      parameters: {
        enforcement: 'ReadonlyDeep',
        ignoreClasses: false,
        ignoreInferredTypes: false,
      },
      returnTypes: {
        enforcement: 'ReadonlyShallow',
        ignoreClasses: false,
        ignoreInferredTypes: false,
      },
      variables: {
        enforcement: 'ReadonlyDeep',
        ignoreClasses: false,
        ignoreInFunctions: false,
        ignoreInferredTypes: false,
      },
    },
  ],
};
