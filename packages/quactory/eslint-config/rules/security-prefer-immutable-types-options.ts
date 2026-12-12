interface Options {
  readonly enforcement:
    'None' | 'ReadonlyShallow' | 'ReadonlyDeep' | 'Immutable';
  readonly ignoreInferredTypes: boolean;
  readonly ignoreClasses: boolean | 'fieldsOnly';
}

interface VariablesOptions extends Options {
  readonly ignoreInFunctions: boolean;
}

/** @see https://github.com/eslint-functional/eslint-plugin-functional/blob/v10.0.1/docs/rules/prefer-immutable-types.md#options */
interface SecurityPreferImmutableTypesOptions extends Options {
  readonly parameters?: Readonly<Options> | undefined;
  readonly returnTypes?: Readonly<Options> | undefined;
  readonly variables?: Readonly<VariablesOptions> | undefined;
}

export function securityPreferImmutableTypesOptions(
  enforcement: 'Immutable' | 'ReadonlyDeep',
): Readonly<SecurityPreferImmutableTypesOptions> {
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
