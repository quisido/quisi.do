/// <reference types="@cloudflare/vitest-plugin/types" />
import { applyD1Migrations } from "cloudflare:test";
import type { D1Migration } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { beforeEach, vi } from "vitest";
import { mockFetch } from "../../test/mock-fetch.js";
import { freezePrototypes } from "./freeze-prototypes.js";

await applyD1Migrations(env.AUTHN_DB, env.TEST_MIGRATIONS);
freezePrototypes();

beforeEach((): void => {

  vi.spyOn(globalThis, "fetch").mockImplementation(mockFetch);

});
