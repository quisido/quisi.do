import { env } from 'cloudflare:workers';

import { assert } from '#lib/assert.js';
import { now } from '#lib/now.js';
import { OAuthProvider } from '#lib/oauth-provider.js';
import type { ReadonlyDeep } from '#lib/readonly-deep.js';

const INSERT_USER_QUERY: string = `
INSERT INTO \`users\` (\`registrationTimestamp\`)
VALUES (?)
RETURNING \`id\`;
`;

const INSERT_OAUTH_QUERY: string = `
INSERT INTO \`oauth\` (\`userId\`, \`oAuthProvider\`, \`oAuthId\`)
VALUES (?, ?, ?);
`;

interface UserRow {
  readonly id: number;
}

interface UserRows {
  readonly results: readonly UserRow[];
}

export async function registerUserId(identityId: string): Promise<number> {
  const userRows: ReadonlyDeep<UserRows> = await env.AUTHN_DB.prepare(
    INSERT_USER_QUERY,
  )
    .bind(now())
    .all<UserRow>();
  const firstUserRow: UserRow | undefined = userRows.results[0];

  assert(firstUserRow !== undefined, 'Expected a registered user row.');

  const userId: number = firstUserRow.id;

  await env.AUTHN_DB.prepare(INSERT_OAUTH_QUERY)
    .bind(userId, OAuthProvider.Patreon, identityId)
    .run();

  return userId;
}
