import { describe, it } from "vitest";
import { env } from "cloudflare:workers";
import formUrlEncoded from "form-urlencoded";
import { expectPatreonOAuthIdentity } from "./expect-patreon-oauth-identity.js";
import { fetch } from "./index.js";
import type { FetchOptions } from "./index.js";
import { createToken } from "#lib/create-token.js";
import { StatusCode } from "#lib/status-code.js";

const PATH = `/patreon/?code=test-code&state=${encodeURIComponent(JSON.stringify({ "returnPath": "/return-path/", "sessionId": "test-session-id" }))}`;

const FETCH_OPTIONS: Readonly<FetchOptions> = {
  "headers": {
    "Cookie": "__Secure-Session-ID=test-session-id",
  },
};

const PATREON_OAUTH_TOKEN_BODY: string = formUrlEncoded({
  "client_id": env.PATREON_OAUTH_CLIENT_ID,
  "client_secret": env.PATREON_OAUTH_CLIENT_SECRET,
  "code": "test-code",
  "grant_type": "authorization_code",
  "redirect_uri": env.PATREON_OAUTH_REDIRECT_URI,
});

const PATREON_OAUTH_TOKEN_HEADERS: Readonly<Record<string, string>> = {
  "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
  "user-agent": "quisido.dev",
};

describe("Patreon OAuth", (): void => {

  it("supports OPTIONS", async (): Promise<void> => {

    const { expectStatus } = await fetch("/patreon/", { "method": "OPTIONS" });
    expectStatus(StatusCode.OK);

  });

  it("succeeds", async (): Promise<void> => {

    const { expectHeaders, expectRedirect, expectUncacheable } =
      await fetch(PATH, {
        ...FETCH_OPTIONS,
        "requests": [
          [`${env.PATREON_OAUTH_HOST}/api/oauth2/token`, {
            "body": PATREON_OAUTH_TOKEN_BODY,
            "headers": PATREON_OAUTH_TOKEN_HEADERS,
            "method": "POST",
          }, new Response("{\"access_token\": \"test-access-token\"}", { "status": StatusCode.OK })],
          [
            expectPatreonOAuthIdentity,
            {
              "headers": {
                "authorization": "Bearer test-access-token",
                "user-agent": "quisido.dev",
              },
              "method": "GET",
            },
            new Response("{\"data\": { \"attributes\": {}, \"id\": \"test-id\" }}", { "status": StatusCode.OK }),
          ],
        ],
      });

    expectUncacheable();
    expectRedirect(`${env.ORIGIN}/return-path/`);
    expectHeaders({
      "set-cookie": [`__Secure-Authentication-Token=${await createToken(env, 1)}`, `Domain=${env.COOKIE_DOMAIN}`, "Max-Age=86400", "HttpOnly", "Partitioned", "Path=/", "SameSite=Lax", "Secure"].join("; "),
    });

  });

});
