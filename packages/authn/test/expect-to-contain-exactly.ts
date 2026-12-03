import { expect } from "vitest";

export function expectToContainExactly<T> (
  array: readonly T[],
  expected: readonly T[],
): void {

  expect(array).toHaveLength(expected.length);

  for (const item of expected) {

    expect(array).toContain(item);

  }

}
