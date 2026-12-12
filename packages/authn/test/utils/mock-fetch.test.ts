import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { mockFetch, REQUEST_QUEUE } from './mock-fetch.js';
import type { ExpectedRequest } from './mock-fetch.js';

const EXPECTED_REQUEST: ExpectedRequest = [
  'https://expected.request/',
  {},
  '',
  {},
];

beforeEach((): void => {
  REQUEST_QUEUE.add(EXPECTED_REQUEST);
});

afterEach((): void => {
  REQUEST_QUEUE.delete(EXPECTED_REQUEST);
});

describe(mockFetch, (): void => {
  it('throws for unexpected inputs', async (): Promise<void> => {
    await expect(mockFetch('https://unexpected.request/', {})).rejects.toThrow(
      'Unexpected fetch call:\nURL:  "https://unexpected.request/"\nInit: {}\n\nExpected one of:\n\nURL:  "https://expected.request/"\nInit: {}',
    );
  });
});
