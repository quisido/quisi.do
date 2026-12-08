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

If you don't know how to accomplish the task, it's possible that the constraints
are wrong (e.g. the environment, tests, library, etc.). Call out any tests that
can't pass, branches that can't be covered, values you can't determine how to
set, etc. If a test failure isn't clear, ask for clarification.

Once tests are passing, use a high-effort review subagent to perform an
adversarial review of the `src` directory's uncommitted changes. Since you
already confirmed the tests as passing, the subagent does not need to run them
and should only focus its review on identifying bugs, performance issues,
security flaws, unhandled edge cases, unsafe data handling, and vulnerabilities.
If the review agent requests changes with which you agree, make those changes,
re-run the tests, and repeat this process.

## Response

- Do not explain why tests _were_ failing or what the fix is. This is test
  driven development, so the user already knows both.
- Do not summarize changes to `src/`. You own the files in `src/`; the user does
  not know and does not need to know its contents.
- If you had to assume or research, state what could have been present in
  `AGENTS.md` to use less tokens in future sessions.
