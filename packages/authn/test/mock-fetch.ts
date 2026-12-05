import { assert, expect } from "vitest";

export type ExpectedRequest = readonly [
  ((url: string) => void) | string,
  Readonly<RequestInit>,
  string | null,
  Readonly<ResponseInit>,
];

const REQUEST_QUEUE: Set<ExpectedRequest> = new Set<ExpectedRequest>();

const toString = ([expectedInput, expectedInit]: ExpectedRequest): string => `${JSON.stringify(expectedInput)} ${JSON.stringify(expectedInit)}`;

async function mockFetch (
  input: Readonly<RequestInfo> | Readonly<URL>,
  init?: Readonly<RequestInit>,
): Promise<Response> {

  assert(typeof input === "string", "Cannot fetch non-string URLs.");

  for (const expectedRequest of REQUEST_QUEUE) {

    const [expectedInput, expectedInit, mockedBody, mockedResponse] =
      expectedRequest;
    try {


      if (typeof expectedInput === "string") {

        expect(input).toBe(expectedInput);

      } else {

        expectedInput(input);

      }

      expect(init).toMatchObject(expectedInit);

    } catch {

      continue;

    }

    REQUEST_QUEUE.delete(expectedRequest);
    return Promise.resolve(new Response(mockedBody, mockedResponse));

  }

  throw new Error(`Unexpected fetch call with ${JSON.stringify(input)} and ${JSON.stringify(init)}\n\nExpected one of:\n${[...REQUEST_QUEUE].map(toString).join("\n")}`);

}

export { mockFetch, REQUEST_QUEUE };
