const READONLY_DEEP_PATTERN: RegExp = /^ReadonlyDeep<.+>$/su;

export const SETTINGS = {
  'es-x': { aggressive: true },
  immutability: {
    overrides: [
      {
        type: {
          from: 'package',
          package: 'quactory/readonly-deep',
          // eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unnecessary-type-assertion -- To infer expression type with `--isolatedDeclarations`, add satisfies and a type assertion "satisfies T as T" to make the type explicit.
          pattern: READONLY_DEEP_PATTERN satisfies RegExp as RegExp,
        },
        to: 'ReadonlyDeep',
      },
      {
        to: 'Immutable',
        type: { from: 'lib', name: ['Promise', 'ReadonlyArray', 'RegExp'] },
      },
    ],
  },
  'import-x/extensions': ['.js', '.json', '.jsonc'],
  vitest: { typecheck: true },
} as const;
