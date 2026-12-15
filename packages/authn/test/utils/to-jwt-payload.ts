import { env } from 'cloudflare:workers';
import { base64url, jwtDecrypt } from 'jose';
import type { JWTPayload } from 'jose';
import { assert } from 'vitest';

const { JWT_ENCRYPTION_SECRET, JWT_AUDIENCE, JWT_ISSUER } = env;

export async function toJwtPayload(cookieValue: string): Promise<JWTPayload> {
  assert(JWT_ENCRYPTION_SECRET !== undefined);

  const { payload } = await jwtDecrypt(
    cookieValue.substring(cookieValue.indexOf('=') + 1),
    base64url.decode(JWT_ENCRYPTION_SECRET),
    { audience: JWT_AUDIENCE, issuer: JWT_ISSUER },
  );

  return payload;
}
