import isStringifiable from './is-stringifiable.js';

const DEFAULT = '[object Object]';

/**
 * Converts a value into a readable string.
 *
 * @example
 * values.map(toString);
 * const message = toString(value);
 */
// eslint-disable-next-line sonarjs/no-built-in-override -- `toString` is `fmrs`'s public API name, mirroring `Object.prototype.toString`.
export default function toString(value: unknown): string {
  if (typeof value === 'undefined') {
    return 'undefined';
  }

  if (typeof value === 'string') {
    return value;
  }

  if (value instanceof Error) {
    return value.message;
  }

  if (Array.isArray(value)) {
    return JSON.stringify(value);
  }

  if (isStringifiable(value)) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-base-to-string -- The result is only used when it is a string.
      const str: unknown = value.toString();
      if (typeof str === 'string' && str !== DEFAULT) {
        return str;
      }
    } catch (_err: unknown) {
      // Do nothing.
    }
  }

  return JSON.stringify(value);
}
