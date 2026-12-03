import assert from "./assert.js";

const SELECT_USERID_FROM_OAUTH_QUERY = `
SELECT \`userId\`
FROM \`oauth\`
WHERE \`oAuthProvider\` = ?
  AND \`oAuthId\` = ?
LIMIT 1;
`;

export async function toUserId (
  env: Env,
  oAuthProvider: string,
  oAuthId: string,
): Promise<number | null> {

  const { results }: Readonly<D1Result<Readonly<Record<string, unknown>>>> =
    await env.AUTHN_DB
      .prepare(SELECT_USERID_FROM_OAUTH_QUERY)
      .bind(oAuthProvider, oAuthId)
      .all();

  const [firstResult] = results;
  if (firstResult === undefined) {

    return null;

  }

  const { userId } = firstResult;
  assert(typeof userId === "number", "Expected user ID to be a number.");
  return userId;

}
