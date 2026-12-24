#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint --cache --cache-strategy content --quiet .;
npx knip;
npx markdownlint --dot --ignore-path ".gitignore" --quiet "**/*.md";
npx vitest run;

# If a Semgrep token exists, scan with `--pro`.
if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
  semgrep scan --matching-explanations --pro --quiet --strict .;

# If a Semgrep token does not exist, run a CI check from the repository root.
else
  (
    cd "$(git rev-parse --show-toplevel)";
    semgrep ci \
      --matching-explanations \
      --quiet \
      --subdir packages/quactory;
  )
fi;
