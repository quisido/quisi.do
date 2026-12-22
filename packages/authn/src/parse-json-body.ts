import type { ReadonlyDeep } from '#lib/readonly-deep.js';

interface JsonBodyValue {
  readonly isJson: true;
  readonly value: unknown;
}

interface JsonBodyAbsent {
  readonly isJson: false;
}

type JsonBody = JsonBodyValue | JsonBodyAbsent;

const parseJsonBody = (body: string): ReadonlyDeep<JsonBody> => {
  try {
    const value: unknown = JSON.parse(body);

    return { isJson: true, value };
  } catch {
    return { isJson: false };
  }
};

export type { JsonBody };
export { parseJsonBody };
