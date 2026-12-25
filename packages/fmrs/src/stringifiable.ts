export interface Stringifiable<T = unknown> {
  readonly toString: () => T;
}
