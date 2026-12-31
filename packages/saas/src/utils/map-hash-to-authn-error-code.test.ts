import { ErrorCode } from '@quisido/authn-shared';
import { describe, expect, it } from 'vitest';
import mapHashToAuthnErrorCode from './map-hash-to-authn-error-code.js';

describe(mapHashToAuthnErrorCode, (): void => {
  it('returns the numeric error code from an authentication hash', (): void => {
    expect(mapHashToAuthnErrorCode(`#authn:error=${ErrorCode.MissingCookies}`)).toBe(ErrorCode.MissingCookies);
  });

  it('rejects unknown codes and malformed hashes', (): void => {
    expect(mapHashToAuthnErrorCode('#authn:error=999999')).toBeNull();
    expect(mapHashToAuthnErrorCode(`#authn:error=${ErrorCode.MissingCookies}x`)).toBeNull();
  });
});
