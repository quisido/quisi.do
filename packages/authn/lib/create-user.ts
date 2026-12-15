import { env } from 'cloudflare:workers';
import { assert } from './assert.js';
import type { OAuthProvider } from './oauth-provider.js';
import type { Gender } from './gender.js';
import { now } from './now.js';

interface User {
  readonly email: string;
  readonly firstName?: string | undefined;
  readonly fullName?: string | undefined;
  readonly gender: Gender;
  readonly oAuthId: string;
  readonly oAuthProvider: OAuthProvider;
}

const INSERT_INTO_EMAILS = `
INSERT INTO \`emails\` (\`address\`, \`userId\`)
VALUES (?, ?);
`;

const INSERT_INTO_OAUTH = `
INSERT INTO \`oauth\` (\`userId\`, \`oAuthProvider\`, \`oAuthId\`)
VALUES (?, ?, ?);
`;

const INSERT_INTO_USERS = `
INSERT INTO \`users\` (\`firstName\`, \`fullName\`, \`gender\`, \`registrationTimestamp\`)
VALUES (?, ?, ?, ?)
RETURNING \`id\`;
`;

export async function createUser({
  email,
  firstName,
  fullName,
  gender,
  oAuthProvider,
  oAuthId,
}: User): Promise<number> {
  const userId: unknown = await env.AUTHN_DB.prepare(INSERT_INTO_USERS)
    .bind(firstName ?? null, fullName ?? null, gender, now())
    .first('id');

  assert(typeof userId === 'number', 'Expected the user ID to be a number.');

  await env.AUTHN_DB.batch([
    env.AUTHN_DB.prepare(INSERT_INTO_EMAILS).bind(email, userId),
    env.AUTHN_DB.prepare(INSERT_INTO_OAUTH).bind(
      userId,
      oAuthProvider,
      oAuthId,
    ),
  ]);

  return userId;
}
