#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint .;
npx vitest run;


(
  cd "$(git rev-parse --show-toplevel)";
  if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
    semgrep scan --pro --strict --subdir packages/quactory;
  else
    semgrep ci --subdir packages/quactory;
  fi;
)
