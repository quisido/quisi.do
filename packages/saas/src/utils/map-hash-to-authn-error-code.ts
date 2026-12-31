import type { ErrorCode } from '@quisido/authn-shared';
import { isErrorCode } from '@quisido/authn-shared';

export default function mapHashToAuthnErrorCode(hash: string): ErrorCode | null {
  const match = /^#authn:error=(?<errorCode>\d+)$/u.exec(hash);
  if (!match) {
    return null;
  }

  const errorCode = Number(match.groups?.['errorCode']);
  if (isErrorCode(errorCode)) {
    return errorCode;
  }

  return null;
}
