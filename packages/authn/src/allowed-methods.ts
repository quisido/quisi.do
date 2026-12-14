import type { ReadonlyDeep } from '#lib/readonly-deep.js';

type AllowedMethod = 'GET' | 'OPTIONS';

const ALLOWED_METHODS: ReadonlyDeep<Record<AllowedMethod, true>> = {
  GET: true,
  OPTIONS: true,
};

const ALLOW_HEADER_VALUE: string = Object.keys(ALLOWED_METHODS).join(', ');

export { ALLOW_HEADER_VALUE, ALLOWED_METHODS };
