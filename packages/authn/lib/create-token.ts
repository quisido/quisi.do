import { env } from 'cloudflare:workers';
import { base64url, EncryptJWT } from 'jose';
import { assert } from './assert.js';
import { now } from './now.js';

const KEY_BYTES = 32;
const KEY_PATTERN: Readonly<RegExp> = /^[A-Za-z0-9_-]{43}$/u;
const MILLISECONDS_PER_SECOND = 1000;
const SECONDS_PER_DAY = 86400;

export async function createToken(userId: number): Promise<string> {
  const { JWT_AUDIENCE, JWT_ENCRYPTION_SECRET, JWT_ISSUER } = env;

  assert(JWT_ENCRYPTION_SECRET !== undefined, 'Missing JWT encryption secret.');
  assert(KEY_PATTERN.test(JWT_ENCRYPTION_SECRET), 'Invalid JWT encryption secret format.');
  const key: Readonly<Uint8Array> = base64url.decode(JWT_ENCRYPTION_SECRET);
  assert(key.length === KEY_BYTES && base64url.encode(key) === JWT_ENCRYPTION_SECRET, 'Invalid JWT encryption secret.');

  const token: string = await new EncryptJWT({})
    .setProtectedHeader({ alg: 'dir', enc: 'A256GCM', typ: 'JWT' })
    .setSubject(userId.toString())
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt(Math.floor(now() / MILLISECONDS_PER_SECOND))
    .setExpirationTime(Math.floor(now() / MILLISECONDS_PER_SECOND) + SECONDS_PER_DAY)
    .encrypt(key);

  return token;
}
