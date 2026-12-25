interface RestrictedProperty {
  readonly object: string;
  readonly property: string;
}

export const RESTRICTED_PROPERTIES: readonly RestrictedProperty[] = [
  { object: 'console', property: 'error' },
  { object: 'console', property: 'info' },
  { object: 'console', property: 'log' },
  { object: 'console', property: 'warn' },
  { object: 'Math', property: 'random' },
  { object: 'Object', property: 'assign' },
  { object: 'Object', property: 'defineProperties' },
  { object: 'Object', property: 'defineProperty' },
  { object: 'Reflect', property: 'set' },
];
