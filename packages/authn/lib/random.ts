import { assert } from './assert.js';

const MAX_UINT32: number = 4294967296; // 2^32

export function random(from: number, to: number): number {
  const [value] = crypto.getRandomValues(new Uint32Array(1));
  assert(value !== undefined, 'Expected `crypto` to generate a random value.');
  const float: number = value / MAX_UINT32;
  return Math.floor(from + float * (to - from + 1));
}
