import sort from './sort.js';

/**
 * Creates a comparator that sorts arrays by the value at `index`.
 *
 * @example
 * entries.sort(sortArraysByIndex(0));
 */
export default function sortArraysByIndex(index: number): (a: readonly unknown[], b: readonly unknown[]) => number {
  return function sortByIndex(arrA: readonly unknown[], arrB: readonly unknown[]): number {
    // eslint-disable-next-line security/detect-object-injection -- `index` is a fixed comparator index supplied to this factory, not untrusted input.
    const valueA: unknown = arrA[index];
    // eslint-disable-next-line security/detect-object-injection -- `index` is a fixed comparator index supplied to this factory, not untrusted input.
    const valueB: unknown = arrB[index];
    return sort(valueA, valueB);
  };
}
