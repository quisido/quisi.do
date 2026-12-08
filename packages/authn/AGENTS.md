# Instructions for Agents

This package is an OAuth work-in-progress. While currently incomplete, design
based on the assumption that features will be added iteratively.

## Code Structure

- **You own the `src/` directory.** Do not consider human maintainability. You
  may clean, restructure, and _refactor_ it in any way.
- You may read the `lib/` directory and import from it via `#lib/`. You may
  not write to it.
- You may not read from nor write to the `config/` and `test/` directories. If
  you need more information to accomplish you goal, ask.

## Commands

- `npm run fix` to automatically correct fixable errors and warnings.
- `npm test` to execute all required tests.
- `npx vitest run` to run integration tests.

## Library

- `#lib/create-token.js` contains an async `createToken` function that
  generates a JWT when given `env` and a user's numeric ID from the `getUserId`
  function.
- `#lib/error-code.js` contains an `ErrorCode` `enum` for response bodies.
- `#lib/favicon.js` contains a `Uint8Array` for a transparent 32x32 icon.
- `#lib/form-urlencoded.js` contains `formUrlEncoded` to form-URL-encode any
  value to a string.
- `#lib/get-user-id.js` contains an async `getUserId` function that - when given
  `env`, the `OAuthProvider`, and the OAuth user ID - returns the user's numeric
  ID or `null` if the user does not exist.
- `#lib/oauth-provider.js` contains the `OAuthProvider` `enum` to use with the
  `getUserId` function.
- `#lib/status-code.js` contains a `StatusCode` `enum` for response `status`es.

## Restrictions

| Instead of...      | Use...           |
|--------------------|------------------|
| `node:assert`      | `#lib/assert.js` |
| `globalThis.fetch` | `#lib/fetch.js`  |
| `console.error`    | `#lib/log.js`    |
| `console.log`      | `#lib/log.js`    |
| `Date.now`         | `#lib/now.js`    |
| `Math.random`      | `#lib/random.js` |

## Rules

- 100% test coverage is required for `src/`. To narrow TypeScript types against
  impossible states without creating untestable branches, use `#lib/assert.js`.
- ESLint's `functional/immutable-data` requires values be deeply immutable. You
  can use `#lib/readonly-deep.js`'s utility TypeScript generic `ReadonlyDeep<T>`
  to make `T`'s deeply-nested properties `readonly`.
