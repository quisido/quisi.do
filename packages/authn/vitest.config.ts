// eslint-disable-next-line import-x/no-nodejs-modules -- `@cloudflare/vitest-plugin` already depends on `node:os`.
import { cpus } from "node:os";
import { defineConfig } from "vitest/config";
import type { InlineConfig } from "vitest/node";
import type { UserConfig } from "vite";
import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import random from "./lib/random.js";

const CPU_COUNT: number = cpus().length;
const REPORTERS: InlineConfig["reporters"] = [["agent", { "summary": false }]];

if (process.env["GITHUB_ACTIONS"] === "true") {

  REPORTERS.push("github-actions");

}

const CONFIG: UserConfig = defineConfig({
  "plugins": [],
  "test": {
    "coverage": {
      "enabled": true,
      "exclude": [
        "coverage/**",
        "lib/**",
        "node_modules/**",
        "worker-configuration.d.ts",
      ],
      "include": ["**/*.ts"],
      "provider": "istanbul",
      "reporter": ["cobertura", "html-spa", "text"],
      "skipFull": true,
      "thresholds": { "100": true },
    },
    "forceRerunTriggers": ["config/", "lib/", "src/", "package.json", "vitest.config.ts", "wrangler.jsonc"],
    "hideSkippedTests": true,
    "isolate": true,
    "logHeapUsage": true,
    "maxWorkers": CPU_COUNT,
    "mockReset": true,
    "name": "Authentication",
    "projects": [
      {
        "extends": true,
        "plugins": [
          cloudflareTest({
            "miniflare": {
              "bindings": {

                /*
                 * Insert randomness into the test environment's variables to
                 * ensure the source does not use hard-coded values.
                 */
                "COOKIE_DOMAIN": `cookie.${random(1, 9999).toString()}.domain`,
                "JWT_AUDIENCE": `https://test.${random(1, 9999).toString()}.jwt.${random(1, 9999).toString()}.audience`,
                "JWT_ISSUER": `https://test.${random(1, 9999).toString()}.jwt.${random(1, 9999).toString()}.issuer`,
                "ORIGIN": `https://test.${random(1, 9999).toString()}.origin:${random(1, 9999).toString()}`,
                "PATREON_OAUTH_CLIENT_ID": "4kCae2AHZdKyyuonaPzhGillxJ2HyyLQEDu8StvMtixBHmWmN4KVG0QVP6R45tjG",
                "PATREON_OAUTH_CLIENT_SECRET": `test-${random(1, 9999).toString()}-patreon-oauth-client-secret`,
                "PATREON_OAUTH_HOST": `patreon.${random(1, 9999).toString()}.oauth.${random(1, 9999).toString()}.host`,
                "PATREON_OAUTH_REDIRECT_URI": `https://localhost:${random(1, 9999).toString()}/patreon/${random(1, 9999).toString()}/`,
                "TEST_MIGRATIONS": await readD1Migrations("migrations"),
                "VERSION": random(1, 9999).toString(),
              },
            },
            "wrangler": {
              "configPath": "./wrangler.jsonc",
              "environment": "test",
            },
          }),
        ],
        "test": {
          "detectAsyncLeaks": true,
          "include": ["test/**/*.test.ts"],
          "name": "Cloudflare Worker",
          "setupFiles": ["./config/vitest-config/workerd-setup-file.ts"],
        },
      },
      {
        "test": {
          "environment": "node",
          "include": ["config/**/*.test.ts", "*.test.ts"],
          "name": "Node",
        },
      },
    ],
    "reporters": REPORTERS,
    "restoreMocks": true,
    "sequence": {
      "concurrent": true,
      "shuffle": {
        "files": true,
        "tests": true,
      },
    },
    "typecheck": {
      "build": false,
      "enabled": true,
      "only": false,
    },
    "unstubEnvs": true,
    "unstubGlobals": true,
  },
});

export default CONFIG;
