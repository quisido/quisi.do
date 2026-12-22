import { describe, expect, it } from 'vitest';
import type { ExpectedRequest } from './mock-fetch.js';
import { mockFetch } from './mock-fetch.js';

const EXPECTED_REQUEST: ExpectedRequest = ['https://expected.request/', {}, '', {}];

describe(mockFetch, (): void => {
  it('throws for unexpected inputs', async (): Promise<void> => {
    mockFetch(EXPECTED_REQUEST);

    await expect(globalThis.fetch('https://unexpected.request/', {})).rejects.toThrow(
      'Unexpected fetch call:\nURL:  "https://unexpected.request/"\nInit: {}\n\nExpected one of:\n\nURL:  "https://expected.request/"\nInit: {}',
    );
  });
});
