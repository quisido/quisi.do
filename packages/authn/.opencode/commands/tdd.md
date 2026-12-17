---
agent: build
description: Make tests pass.
---
# Test Driven Development

Instructions apply to **this directory**. Ignore the repository root and sibling
directories.

## Goal

This package uses test-driven-development and contains failing tests. Run
`npx vitest run` to identify what is failing, then change `src/` to correct it.

Your constraints (e.g. the environment, library, tests, library, etc.) may be
misconfigured. If a test can't pass, a branch can't be covered, a solution/value
can't be determined, or any other blocker is encountered, **stop executing** and
**ask for clarification**. Accurate constraints and tests are _more important_
than a solution.

Once tests pass, use a high-effort review subagent to review the `src`
directory's uncommitted changes. Since you already confirmed the tests pass, the
subagent does not need to run them and should only focus its review on
identifying bugs, performance issues, security flaws, unhandled edge cases,
unsafe data handling, and vulnerabilities. If the review agent requests changes
with which you agree, make those changes, re-run the tests, and repeat this
process.

## Response

- Do not explain why tests _were_ failing. This is test driven development, so
  the user already knows.
- Do not summarize changes to `src/` or reference code in the `src/` directory.
  **You own the files in `src/`**; the user does not know its contents.
- If you had to assume or research, state what could have been present in
  `AGENTS.md` to use less tokens in future sessions.
- If you could not handle an edge case because the branch was uncovered, inform
  the user to add that test.
