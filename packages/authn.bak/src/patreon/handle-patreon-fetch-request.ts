import type AuthnFetchHandler from '../authn-fetch-handler.js';
import { OAuthProvider } from '../constants/oauth-provider.js';
import getOAuthUserId from '../oauth/get-oauth-user-id.js';
import fetchPatreonIdentity from './fetch-patreon-identity.js';
import getPatreonAccessToken from './get-patreon-access-token.js';
import insertIntoOAuth from './insert-into-oauth.js';
import mapPatreonIdentityToUserRow from './map-patreon-identity-to-user-row.js';
import type PatreonIdentity from './patreon-identity.js';

export default async function handlePatreonFetchRequest(
  this: AuthnFetchHandler,
): Promise<Response> {
  const accessToken: string = await getPatreonAccessToken.call(this);
  const identity: PatreonIdentity = await fetchPatreonIdentity.call(
    this,
    accessToken,
  );

  // error handling still needs to be migrated:
  const userId: number | null = getOAuthUserId.call(this);

  // Existing user
  if (userId !== null) {
    this.setFiscalResponsibility(userId);
    return new Response(null, { status: 204 });
  }

  const newUserId: number = await insertIntoOAuth.call(
    this,
    OAuthProvider.Patreon,
    identity.id,
    mapPatreonIdentityToUserRow(identity),
  );

  this.setFiscalResponsibility(newUserId);
  return new Response(null, { status: 204 });
}
