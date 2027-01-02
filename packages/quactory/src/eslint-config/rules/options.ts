const CONSTANT_BINARY_EXPRESSION = { checkRelationalComparisons: true } as const;

const FUNC_STYLE_OPTIONS = { overrides: { namedExports: 'ignore' } } as const;

const IMMUTABLE_DATA = {
  ignoreAccessorPattern: ['process.exitCode', 'this.#*'],
  ignoreClasses: false,
  ignoreImmediateMutation: false,
  ignoreMapsAndSets: false,
  ignoreNonConstDeclarations: false,
} as const;

const IMMUTABLE_TYPES = {
  enforcement: 'ReadonlyShallow',
  ignoreClasses: 'fieldsOnly',
  ignoreInferredTypes: false,
  parameters: { enforcement: 'ReadonlyShallow', ignoreClasses: 'fieldsOnly', ignoreInferredTypes: false },
  returnTypes: { enforcement: 'ReadonlyShallow', ignoreClasses: 'fieldsOnly', ignoreInferredTypes: false },
  variables: {
    enforcement: 'ReadonlyShallow',
    ignoreClasses: 'fieldsOnly',
    ignoreInferredTypes: false,
    ignoreInFunctions: false,
  },
} as const;

const IMPLICIT_DEPENDENCIES = {
  // no-dd-sa:typescript-inclusive/identifiers: Dependency-controlled identifier
  whitelist: [
    /**
     * `package.json`'s `imports` prefixed with `#` are erroneously
     * identified as "" by SonarJS.
     */
    '',
    'cloudflare:durable-objects',
    'cloudflare:email',
    'cloudflare:node',
    'cloudflare:pipelines',
    'cloudflare:sockets',
    'cloudflare:test',
    'cloudflare:workers',
    'cloudflare:workflows',
  ],
} as const;

const MAGIC_NUMBERS = {
  ignore: [-1, 0, 1],
  ignoreEnums: true,
  ignoreNumericLiteralTypes: true,
  ignoreReadonlyClassProperties: true,
  ignoreTypeIndexes: true,
} as const;

const NO_USE_BEFORE_DEFINE_OPTIONS = {
  allowNamedExports: false,
  classes: true,
  enums: true,
  functions: true,
  ignoreTypeReferences: true,
  typedefs: false,
  variables: true,
} as const;

const SIMPLE_IMPORT_SORT_OPTIONS = {
  groups: [['^bun:', '^node:'], ['^@?\\w', '^\\.\\./\\.\\./', '^\\.\\./', '^\\./'], ['^\\u0000']],
} as const;

const STYLISTIC_MAX_LEN_OPTIONS = {
  code: 120,
  ignoreComments: false,
  ignorePattern:
    '^(?:export (?:default )?(?:async )?function |\\s*\\/\\/ (?:@ts-expect-error|eslint-disable-next-line (?:@[\\d\\w][-\\d\\w]*\\/)?[\\d\\w][-\\d\\w]*)[^-\\d\\w])',
  ignoreRegExpLiterals: true,
  ignoreStrings: true,
  ignoreTemplateLiterals: true,
  ignoreTrailingComments: false,
  ignoreUrls: true,
  tabWidth: 2,
} as const;

const UNUSED_MODULES = {
  ignoreUnusedTypeExports: false,
  missingExports: true,
  suppressMissingFileEnumeratorAPIWarning: true,
  unusedExports: true,
} as const;

const UNUSED_VARS = {
  args: 'all',
  argsIgnorePattern: '^_',
  caughtErrors: 'all',
  caughtErrorsIgnorePattern: '^_',
  ignoreRestSiblings: false,
} as const;

export {
  CONSTANT_BINARY_EXPRESSION,
  FUNC_STYLE_OPTIONS,
  IMMUTABLE_DATA,
  IMMUTABLE_TYPES,
  IMPLICIT_DEPENDENCIES,
  MAGIC_NUMBERS,
  NO_USE_BEFORE_DEFINE_OPTIONS,
  SIMPLE_IMPORT_SORT_OPTIONS,
  STYLISTIC_MAX_LEN_OPTIONS,
  UNUSED_MODULES,
  UNUSED_VARS,
};
