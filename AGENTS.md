# Instructions for agents

- When authoring scripts, use TypeScript exclusively.
- When running build and test scripts, write the output to a temporary file, e.g.
  `npm test > /tmp/opencode/test.log 2>&1`.
- Then search that file with `rg` or `tail`, e.g. `rg --context 3 --max-count 5 'FAIL' /tmp/opencode/test.log`.

## Monorepo layout

npm workspaces under `packages/*` with three package types, distinguished by `package.json`:

- **Applications** are `private` with a non-GitHub homepage (`saas/`, `game/`).
- **Services** are private Cloudflare Workers (`authn/`, `csp/`).
- **Libraries** are public npm packages (`fmrs`, `number-format-react`, `quactory`, `quisido`, `use-force-update`,
  `use-shallow-memo`) and are the build dependencies consumed by the apps and services.

`packages/authn.bak/` is a disabled backup of the pre-rewrite authn (every script is `exit 0`); do not work there, but
root metadata tests still scan it. The README and some root `package.json` scripts (`worker`, `cloudflare-utils`,
`eslint-config`) still reference removed packages — trust the actual `packages/` directory.

`packages/quisido/` is the shared build/lint/test CLI used by every package. Other packages' scripts (`quisido build`,
`quisido test`, ...) depend on it being built and globally linked first (`npm --workspace=packages/quisido link`), which
is why root `npm run build` runs in the fixed order: build `quisido`, link `quisido`, then `npm --workspaces run build`.

TypeScript is aliased twice on purpose: `@typescript/native` is TypeScript 7 and supplies the `tsc` used for builds,
while `typescript` aliases `@typescript/typescript6` (providing `tsc6` and the compiler API for typescript-eslint). Keep
both.

## Commands

- Scope everything with workspaces: `npm --workspace=packages/<name> run <script>`.
- Root shortcuts run a package's dev server: `npm run authn`, `npm run csp`, `npm run fmrs`, `npm run game`,
  `npm run quisido`, `npm run saas`.
- Root `npm start` (via `scripts/start.ts`) only starts the published, non-private workspaces, so use the shortcuts for
  apps and services. `npm start`, `npm run update`, and `npm run publish` all run through `bun`.
- `quisido test` runs attw (are-the-types-wrong), ESLint, publint, and Vitest concurrently, and writes JSON reports to
  `.tests/` in the package; attw/publint skip private packages. CI builds before testing, so run `npm run build` first
  when attw or publint fails after a clean checkout.
- Run a focused test with Vitest directly: `npm --workspace=packages/<name> run vitest:run -- <file>` (each package also
  has `vitest` / `vitest:watch`).

## Root metadata tests

Root-level Vitest files (`packages.test.ts`, `package.test.ts`, `quisido.test.ts`, `vscode.test.ts`) enforce monorepo
conventions and run with `npx vitest run` at the repo root. They scan every directory under `packages/` (including
`authn.bak/`), so any new directory needs a `package.json` with a `funding` field. When adding or editing a workspace
they also require any workspace `overrides` mirrored into the root `package.json` `overrides`, and
`quisido.code-workspace` settings kept in sync with `.vscode/settings.json`.

## Cloudflare services

- `csp/` runs `wrangler dev --persist-to ../../.wrangler/state` (shared state at the repo root). Seed its D1 database
  from `sql/` with `local:init` / `local:reinit`; staging/production deploys use `wrangler deploy --env` scripts.
- `authn/` is the Patreon OAuth service, largely agent-authored. `packages/authn/AGENTS.md` imposes strict boundaries:
  agents own `src/`, `lib/` is read-only (import via `#lib/`), and `config/`/`test/` are off-limits. `npm run build` is
  codegen (`wrangler types` → `worker-configuration.d.ts`); never hand-edit that file. `npm test` runs a custom pipeline
  (shell tests, dependency-cruiser, ESLint, knip, tsc, Vitest, semgrep), not `quisido test`.
- Secrets belong in uncommitted `.dev.vars` (`authn` requires `JWT_ENCRYPTION_SECRET`). Worker code uses Web
  `Request`/`Response` APIs and typed bindings, not Node APIs.

## Linting

The root `eslint.config.ts` ignores `packages/**`; lint packages with `npm --workspace=packages/<name> run eslint`. Node
built-ins are only allowed in root `scripts/`, `utils/`, `*.test.ts`, and `.github/actions/`. Root `npm test` also
markdownlints every `*.md` file (`.markdownlint.jsonc`).

Several packages have their own `AGENTS.md` (authn, csp, fmrs, number-format-react, quisido, saas, use-force-update,
use-shallow-memo); follow them when working inside those packages.

## Error handling

- Always include non-PII context.
- Avoid blanket `try`/`catch` that swallows errors; re-throw or wrap with domain-specific errors.
- Do not log secrets or PII; apply redaction where needed.
- Standardize log levels as error, warning, or informational.
- Use `try`/`catch` around `await` at logical boundaries.

## Naming conventions

- Avoid abbreviations unless they are widely recognized.
- Prefer private member variables with `#` over `private`.
- Use meaningful and descriptive names.
- Use `on<Event>` for event handlers (e.g., `onClick`, `onSubmit`).
- Use singular nouns for types and interfaces, plural for arrays.
- Use verbs for function and method names.

### Casing

- Use ALL_CAPS for constants
- Use camelCase for variables, functions, and methods.
- Use PascalCase for classes, components, enums, interfaces, and type aliases.
- Third party API calls may keep their original casing; that casing may be converted to this repository's casing at API
  call boundaries.
