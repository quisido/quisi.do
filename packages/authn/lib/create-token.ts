import { EncryptJWT, base64url } from "jose";
import assert from "./assert.js";
import now from "./now.js";
import type { ReadonlyDeep } from "./readonly-deep.js";

const KEY_BYTES = 32;
const KEY_PATTERN = /^[A-Za-z0-9_-]{43}$/u;

export async function createToken (
  { JWT_AUDIENCE, JWT_ENCRYPTION_SECRET, JWT_ISSUER }: ReadonlyDeep<Env>,
  userId: number,
): Promise<string> {

  assert(JWT_ENCRYPTION_SECRET !== undefined, "Missing JWT encryption secret.");
  assert(KEY_PATTERN.test(JWT_ENCRYPTION_SECRET), "Invalid JWT encryption secret format.");
  const key: Uint8Array = base64url.decode(JWT_ENCRYPTION_SECRET);
  assert(key.length === KEY_BYTES && base64url.encode(key) === JWT_ENCRYPTION_SECRET, "Invalid JWT encryption secret.");

  const token: string = await new EncryptJWT({})
    .setProtectedHeader({ "alg": "dir", "enc": "A256GCM", "typ": "JWT" })
    .setSubject(userId.toString())
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt(Math.floor(now() / 1000))
    .setExpirationTime(Math.floor(now() / 1000) + 86400)
    .encrypt(key);

  return token;

}
