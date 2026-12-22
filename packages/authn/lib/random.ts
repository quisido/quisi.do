import { assert } from './assert.js';

const INCLUSIVE_OFFSET = 1n;
const UINT64_SIZE = 18446744073709551616n; // 2^64

export function random(from: number, to: number): number {
  assert(Number.isSafeInteger(from) && Number.isSafeInteger(to), 'Expected safe integer bounds.');
  assert(from <= to, 'Expected the lower bound to be at most the upper bound.');

  const minimum = BigInt(from);
  const size = BigInt(to) - minimum + INCLUSIVE_OFFSET;
  // Discard the incomplete final group so each remainder occurs equally often.
  const limit = UINT64_SIZE - (UINT64_SIZE % size);
  const buffer = new BigUint64Array(1);
  do {
    crypto.getRandomValues(buffer);
    assert(buffer[0] !== undefined, 'Expected `crypto` to generate a random value.');
  } while (buffer[0] >= limit);

  return Number(minimum + (buffer[0] % size));
}
