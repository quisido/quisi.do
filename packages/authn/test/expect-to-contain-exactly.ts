import { expect } from "vitest";

export function expectToContainExactly<T> (
  array: readonly T[],
  expected: readonly T[],
  message: string,
): void {

  expect(array, message).toHaveLength(expected.length);

  for (const item of expected) {

    expect(array, message).toContain(item);

  }

}
