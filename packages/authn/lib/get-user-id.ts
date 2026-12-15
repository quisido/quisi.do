import { env } from 'cloudflare:workers';
import { assert } from './assert.js';
import type { OAuthProvider } from './oauth-provider.js';

interface Row {
  readonly userId: number;
}

const SELECT_USERID_FROM_OAUTH_QUERY = `
SELECT \`userId\`
FROM \`oauth\`
WHERE \`oAuthProvider\` = ?
  AND \`oAuthId\` = ?
LIMIT 1;
`;

export async function getUserId(
  oAuthProvider: OAuthProvider,
  oAuthId: string,
): Promise<number | null> {
  // eslint-disable-next-line functional/prefer-immutable-types -- We don't control the mutability of `D1Result`.
  const { results } = await env.AUTHN_DB.prepare(SELECT_USERID_FROM_OAUTH_QUERY)
    .bind(oAuthProvider, oAuthId)
    .all<Row>();

  const [firstResult] = results;
  if (firstResult === undefined) {
    return null;
  }

  const { userId } = firstResult;
  assert(typeof userId === 'number', 'Expected user ID to be a number.');
  return userId;
}
