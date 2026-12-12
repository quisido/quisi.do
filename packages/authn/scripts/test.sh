#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint --quiet .;
npx tsc --skipLibCheck;
npx vitest run;

(
  cd "$(git rev-parse --show-toplevel)";
  if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
    semgrep scan --pro --strict --subdir packages/authn;
  else
    semgrep ci --subdir packages/authn;
  fi;
)
