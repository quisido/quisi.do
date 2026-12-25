// `readonly T[]` keeps `Tuple`s immutable while still exposing Array methods.
export type Tuple<T, S extends number, P extends readonly unknown[] = []> = readonly T[] &
  (P['length'] extends S ? P : Tuple<T, S, readonly [...P, T]>);
