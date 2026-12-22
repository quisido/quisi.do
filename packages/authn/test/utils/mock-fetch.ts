import { assert, expect, vi } from 'vitest';

export type ExpectedRequest = readonly [
  ((url: string) => void) | string,
  ((init: Readonly<RequestInit>) => void) | Readonly<RequestInit>,
  string | null,
  Readonly<ResponseInit>,
];

const toLine = ([expectedInput, expectedInit]: ExpectedRequest): string =>
  `URL:  ${JSON.stringify(expectedInput)}\nInit: ${JSON.stringify(expectedInit)}`;

export function mockFetch(...expectedRequests: readonly ExpectedRequest[]): void {
  const requestQueue: Set<ExpectedRequest> = new Set<ExpectedRequest>(expectedRequests);

  vi.spyOn(globalThis, 'fetch').mockImplementation(
    async (input: Readonly<RequestInfo> | Readonly<URL>, init?: Readonly<RequestInit>): Promise<Response> => {
      assert(typeof input === 'string', 'Cannot fetch non-string URLs.');

      for (const expectedRequest of requestQueue) {
        const [expectedInput, expectedInit, mockedBody, mockedResponse] = expectedRequest;
        try {
          if (typeof expectedInput === 'string') {
            expect(input).toBe(expectedInput);
          } else {
            expectedInput(input);
          }

          if (typeof expectedInit === 'function') {
            assert(init !== undefined, `Expected a RequestInit for ${input}.`);
            expectedInit(init);
          } else {
            expect(init).toMatchObject(expectedInit);
          }
        } catch {
          continue;
        }

        requestQueue.delete(expectedRequest);
        return Promise.resolve(new Response(mockedBody, mockedResponse));
      }

      throw new Error(
        `Unexpected fetch call:\nURL:  ${JSON.stringify(input)}\nInit: ${JSON.stringify(init)}\n\nExpected one of:\n\n${[...requestQueue].map(toLine).join('\n\n')}`,
      );
    },
  );
}
