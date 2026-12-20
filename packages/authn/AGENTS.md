# Instructions for Agents

This package is an OAuth system for Patreon. Assume that more features will be added iteratively.

## Code Structure

- **You own the `src/` directory.** Do not consider human maintainability. You may clean, restructure, and _refactor_ it
  in any way.
  - Write code that will be easy for an AI agent to debug and extend.
  - Prefer deep modules with clear module boundaries.
  - Since a human neither maintains or knows the contents of the `src/` directory, **do not** explain why tests were
    failing, respond with references to code in `src/`, or summarize your changes in `src/`.
- You may read the `lib/` directory and import from it via `#lib/`. You may not write to it.
- You may not read from nor write to the `config/` and `test/` directories. If you need more information to accomplish
  your goal, ask.

## Commands

Use this package, not the git root, as your working directory.

- `npm run fix` to automatically correct fixable errors and warnings.
- `npm test` to execute all required tests.
- `npx vitest run` to run integration tests.

## Library

- `#lib/create-token.js` contains an async `createToken` function that generates a JWT when given a user's numeric ID
  from the `getUserId` function.
- `#lib/create-user.js` contains an async `createUser` function that creates a user and returns their numeric ID.
  Provide the user's email, first name, full name, gender, OAuth provider, and OAuth ID.
- `#lib/error-code.js` contains an `ErrorCode` `enum` for representing unique error states.
- `#lib/favicon.js` contains a `Uint8Array` for a transparent 32x32 icon.
- `#lib/form-urlencoded.js` contains `formUrlEncoded` to form-URL-encode any value to a string.
- `#lib/gender.js` contains a `Gender` `enum` to represent a user's gender.
- `#lib/get-user-id.js` contains an async `getUserId` function that returns the user's numeric ID or `null` if the user
  does not exist. Provide the user's OAuth provider and OAuth ID.
- `#lib/oauth-provider.js` contains the `OAuthProvider` `enum` to represent OAuth providers.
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

- 100% test coverage is required for `src/`. To narrow TypeScript types against impossible states without creating
  untestable branches, use `#lib/assert.js`.
- ESLint's `functional/immutable-data` requires values be deeply immutable. You can use `#lib/readonly-deep.js`'s
  utility TypeScript generic `ReadonlyDeep<T>` to make `T`'s deeply-nested properties `readonly`.
- You may not use ESLint directive comments.
