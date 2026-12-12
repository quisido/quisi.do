import type { ReadonlyDeep } from '../readonly-deep.js';

interface Matcher<F extends string> {
  readonly from: F;
  readonly ignoreName?: string | readonly string[];
  readonly ignorePattern?: Readonly<RegExp> | ReadonlyArray<Readonly<RegExp>>;
  readonly name?: string | readonly string[];
  readonly pattern?: Readonly<RegExp> | ReadonlyArray<Readonly<RegExp>>;
}

interface FileMatcher extends Matcher<'file'> {
  readonly path?: string;
}

interface PackageMatcher extends Matcher<'package'> {
  readonly package?: string;
}

/** @see https://github.com/eslint-functional/eslint-plugin-functional/blob/v10.0.1/docs/rules/prefer-immutable-types.md#options */
interface Options {
  readonly enforcement:
    'None' | 'ReadonlyShallow' | 'ReadonlyDeep' | 'Immutable';
  readonly ignoreInferredTypes: boolean;
  readonly ignoreClasses: boolean | 'fieldsOnly';
  readonly ignoreNamePattern?: readonly string[] | string;
  readonly ignoreTypePattern?: readonly string[] | string;

  readonly parameters?: Readonly<{
    enforcement: 'None' | 'ReadonlyShallow' | 'ReadonlyDeep' | 'Immutable';
    ignoreInferredTypes: boolean;
    ignoreClasses: boolean | 'fieldsOnly';
    ignoreNamePattern?: readonly string[] | string;
    ignoreTypePattern?: readonly string[] | string;
  }>;

  readonly returnTypes?: Readonly<{
    enforcement: 'None' | 'ReadonlyShallow' | 'ReadonlyDeep' | 'Immutable';
    ignoreInferredTypes: boolean;
    ignoreClasses: boolean | 'fieldsOnly';
    ignoreNamePattern?: string[] | string;
    ignoreTypePattern?: string[] | string;
  }>;

  readonly variables?: Readonly<{
    enforcement: 'None' | 'ReadonlyShallow' | 'ReadonlyDeep' | 'Immutable';
    ignoreInFunctions: boolean;
    ignoreInferredTypes: boolean;
    ignoreClasses: boolean | 'fieldsOnly';
    ignoreNamePattern?: readonly string[] | string;
    ignoreTypePattern?: readonly string[] | string;
  }>;

  readonly fixer?: Readonly<{
    ReadonlyShallow?:
      | Readonly<{ pattern: string; replace: string }>
      | ReadonlyArray<{ pattern: string; replace: string }>;
    ReadonlyDeep?:
      | Readonly<{ pattern: string; replace: string }>
      | ReadonlyArray<{ pattern: string; replace: string }>;
    Immutable?:
      | Readonly<{ pattern: string; replace: string }>
      | ReadonlyArray<{ pattern: string; replace: string }>;
  }>;

  readonly suggestions?: Readonly<{
    ReadonlyShallow?: ReadonlyArray<
      ReadonlyArray<{ pattern: string; replace: string; message?: string }>
    >;
    ReadonlyDeep?: ReadonlyArray<
      ReadonlyArray<{ pattern: string; replace: string; message?: string }>
    >;
    Immutable?: ReadonlyArray<
      ReadonlyArray<{ pattern: string; replace: string; message?: string }>
    >;
  }>;

  readonly overrides?: ReadonlyArray<
    Readonly<{
      specifiers: ReadonlyArray<FileMatcher | Matcher<'lib'> | PackageMatcher>;
      options: Omit<Options, 'overrides'>;
      inherit?: boolean;
      disable: boolean;
    }>
  >;
}

export function preferImmutableTypesOptions(
  enforcement: 'Immutable' | 'ReadonlyDeep',
): ReadonlyDeep<Options> {
  return {
    enforcement,
    ignoreClasses: false,
    ignoreInferredTypes: false,
    parameters: {
      enforcement,
      ignoreClasses: false,
      ignoreInferredTypes: false,
    },
    returnTypes: {
      enforcement,
      ignoreClasses: false,
      ignoreInferredTypes: false,
    },
    variables: {
      enforcement,
      ignoreClasses: false,
      ignoreInFunctions: false,
      ignoreInferredTypes: false,
    },
  };
}
