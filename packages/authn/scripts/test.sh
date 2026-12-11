#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint --quiet .;
npx tsc --skipLibCheck;
npx vitest run;

if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
  semgrep scan --metrics=off --pro --strict;
else
  semgrep ci --metrics=off;
fi;
