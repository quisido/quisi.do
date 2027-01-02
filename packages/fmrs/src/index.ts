import { sortArraysByIndex } from './sort-arrays-by-index.js';

export { hasKeys } from './has-keys.js';
export { identity } from './identity.js';
export { is } from './is.js';
export { isArray } from './is-array.js';
export { isBoolean } from './is-boolean.js';
export { isDefined } from './is-defined.js';
export { isNot } from './is-not.js';
export { isNumber } from './is-number.js';
export { isObject } from './is-object.js';
export { isPromise } from './is-promise.js';
export { isRecord } from './is-record.js';
export { isString } from './is-string.js';
export { isUndefined } from './is-undefined.js';
export { mapBooleanToNumber } from './map-boolean-to-number.js';
export { mapEntriesToRecord } from './map-entries-to-record.js';
export { mapEntryToKey } from './map-entry-to-key.js';
export { mapEntryToValue } from './map-entry-to-value.js';
export { mapMapToEntries } from './map-map-to-entries.js';
export { mapMapToRecord } from './map-map-to-record.js';
export { type Entry, mapObjectToEntries } from './map-object-to-entries.js';
export { mapObjectToKeys } from './map-object-to-keys.js';
export { mapStringToByteLength } from './map-string-to-byte-length.js';
export { not } from './not.js';
export { reduceEntriesToRecord } from './reduce-entries-to-record.js';
export { sort } from './sort.js';
export { sortNumbers } from './sort-numbers.js';
export { sortStrings } from './sort-strings.js';
export { type Stringifiable } from './stringifiable.js';
export { sortArraysByIndex };
export { toError } from './to-error.js';
export { toIndex } from './to-index.js';
export { toString } from './to-string.js';

/**
 * Sorts entry-like arrays by their first item.
 *
 * @example
 * entries.sort(sortEntriesByKey);
 */
export const sortEntriesByKey: (a: readonly unknown[], b: readonly unknown[]) => number = sortArraysByIndex(0);

/**
 * Sorts entry-like arrays by their second item.
 *
 * @example
 * entries.sort(sortEntriesByValue);
 */
export const sortEntriesByValue: (a: readonly unknown[], b: readonly unknown[]) => number = sortArraysByIndex(1);
