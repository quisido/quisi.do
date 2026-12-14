#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint .;
npx vitest run;


if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
  semgrep scan --matching-explanations --pro --quiet --strict .;
else
  (
    cd "$(git rev-parse --show-toplevel)";
    semgrep ci \
      --matching-explanations \
      --quiet \
      --subdir packages/quactory;
  )
fi;
