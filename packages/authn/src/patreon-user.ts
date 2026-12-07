import assert from "#lib/assert.js";
import now from "#lib/now.js";
import type { ReadonlyDeep } from "#lib/readonly-deep.js";
import { OAuthProvider } from "#lib/oauth-provider.js";
import isObjectRecord from "./is-object-record.js";

const MILLISECONDS_PER_SECOND: number = 1_000;

export default function createUserId(
	env: ReadonlyDeep<Env>,
	identityId: string,
): ReadonlyDeep<Promise<number>> {
	return env.AUTHN_DB.batch([
		env.AUTHN_DB.prepare(
			"INSERT INTO users (registrationTimestamp) VALUES (?);",
		).bind(Math.floor(now() / MILLISECONDS_PER_SECOND)),
		env.AUTHN_DB.prepare(
			"INSERT INTO oauth (userId, oAuthProvider, oAuthId) SELECT last_insert_rowid(), ?, ?;",
		).bind(OAuthProvider.Patreon, identityId),
	]).then((results: unknown): number => {
		assert(Array.isArray(results), "Failed to create user.");

		const first: unknown = results[0];
		assert(isObjectRecord(first), "Failed to create user.");

		const { meta } = first;
		assert(isObjectRecord(meta), "Failed to create user.");

		const { last_row_id: userId } = meta;
		assert(typeof userId === "number", "Failed to create user.");
		assert(Number.isSafeInteger(userId), "Failed to create user.");
		assert(userId > 0, "Failed to create user.");

		return userId;
	});
}
