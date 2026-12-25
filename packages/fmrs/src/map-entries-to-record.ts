/**
 * A mutable reducer significantly improves performance. This is a safe
 * operation, because we control the record end-to-end.
 */
const reduceEntriesToRecord = <K extends number | string | symbol, V>(
  record: Record<K, V>,
  [key, value]: readonly [K, V],
): Record<K, V> => {
  Object.defineProperty(record, key, { configurable: true, enumerable: true, value, writable: true });
  return record;
};

/**
 * Converts an array of `[key, value]` entries into a record.
 *
 * @example
 * mapEntriesToRecord([['a', 1], ['b', 2]]);
 */
export default function mapEntriesToRecord<K extends number | string | symbol, V>(
  entries: ReadonlyArray<readonly [K, V]>,
): Record<K, V> {
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions, @typescript-eslint/no-unsafe-type-assertion -- `{}` cannot be assigned to the generic `Record<K, V>` without a cast; the reducer's types carry the key and value types.
  return entries.reduce(reduceEntriesToRecord<K, V>, {} as Record<K, V>);
}
