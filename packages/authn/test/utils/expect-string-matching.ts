import { expect } from 'vitest';

export function expectStringMatching(pattern: RegExp): string {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return -- We don't control Vitest's `any` type here.
  return expect.stringMatching(pattern);
}
