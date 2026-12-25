export type Entry<T extends object> = [keyof T, T[keyof T]];

/**
 * Converts an object into an array of typed entries.
 *
 * @example
 * mapObjectToEntries({ a: 1, b: 2 });
 */
export default function mapObjectToEntries<T extends object>(obj: T): ReadonlyArray<Entry<T>> {
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unsafe-type-assertion -- `Object.entries` returns loosely typed `[string, any][]` tuples; the cast recovers the entry types of `obj`, which is sound because the entries are `obj`'s own enumerable properties.
  return Object.entries(obj) as unknown as ReadonlyArray<Entry<T>>;
}
