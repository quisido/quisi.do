import type { ParseError } from 'jsonc-parser';
import { parse, printParseErrorCode } from 'jsonc-parser';

export function parseJsonc(value: string): unknown {
  // eslint-disable-next-line functional/prefer-immutable-types -- Mutability required.
  const errs: ParseError[] = [];
  const result: unknown = parse(value, errs, {
    allowEmptyContent: false,
    allowTrailingComma: true,
    disallowComments: false,
  });

  if (errs.length === 0) {
    return result;
  }

  const mapToString = ({ error, length, offset }: Readonly<ParseError>): string => {
    const id: string = value.substring(offset, offset + length);
    return `${printParseErrorCode(error)}: ${id} at ${offset}`;
  };

  throw new Error(`An error occurred while parsing JSON with comments:\n${errs.map(mapToString).join('\n')}`, {
    cause: value,
  });
}
