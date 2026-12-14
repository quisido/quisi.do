import type { RulesConfig } from '@eslint/core';

/**
 * The "agent config" is an ESLint configuration for files owned by coding
 * agents. It should optimize for code accuracy, maintainability, and security.
 */
export const AGENT_TYPESCRIPT_RULES: Readonly<RulesConfig> = {
  complexity: 'error',
  'eslint-comments/no-use': 'error',
  'max-depth': 'error', // 4
  'max-lines': 'error', // 300
  'max-lines-per-function': 'error', // 50
  'max-nested-callbacks': 'error', // 10
  'max-statements': 'error', // 10
  'no-await-in-loop': 'error',
  'no-console': 'error',
  'no-inline-comments': 'error',
  'sonarjs/cognitive-complexity': 'error',
  'sonarjs/cyclomatic-complexity': 'error',
  'sonarjs/expression-complexity': 'error',
  'sonarjs/max-lines': 'error',
  'sonarjs/max-lines-per-function': 'error',
  'sonarjs/nested-control-flow': 'error',
  'sonarjs/no-commented-code': 'error',
  'sonarjs/no-sonar-comments': 'error',
  'sonarjs/no-wildcard-import': 'error',

  // This is only a warning, because it is fixable but should not block.
  '@stylistic/padded-blocks': ['warn', 'never'],

  'eslint-comments/no-restricted-disable': ['error', '*'],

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

  'import-x/no-extraneous-dependencies': ['error', { devDependencies: false }],

  'max-params': ['error', { countThis: 'never' }], // 3

  'no-comments/disallowComments': ['error', { allow: [] }],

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

  'no-restricted-properties': [
    'error',
    // no-console
    { object: 'console', property: 'error' },
    { object: 'console', property: 'info' },
    { object: 'console', property: 'log' },
    { object: 'console', property: 'warn' },
    // crypto
    { object: 'Math', property: 'random' },
    // immutability
    { object: 'Object', property: 'assign' },
    { object: 'Object', property: 'defineProperties' },
    { object: 'Object', property: 'defineProperty' },
    { object: 'Reflect', property: 'set' },
  ],

  'no-restricted-syntax': [
    'error',
    {
      message: 'No prototype assignment.',
      selector:
        "AssignmentExpression > MemberExpression.left[property.name='prototype']",
    },
    {
      message: 'Do not use `let`.',
      selector: "Program > VariableDeclaration[kind='let']",
    },
  ],
};
