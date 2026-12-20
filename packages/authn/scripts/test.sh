#!/usr/bin/env bash

set -Eeuo pipefail;

# Enforce only TypeScript files.
invalid_files=$(find src/ -type f ! -name "*.ts" | sed 's/^/• /');
if [ -n "$invalid_files" ]; then
  if [[ "${GITHUB_ACTIONS:-}" == "true" ]]; then
    printf '::error title=Invalid file extensions::`src/` may only contain TypeScript files.%%0A%s\n' "$(printf '%s' "$invalid_files" | sed ':a;N;$!ba;s/%/%25/g;s/\n/%0A/g;s/\r/%0D/g')";
  elif [[ -t 2 && -z "${NO_COLOR:-}" ]]; then
    printf '\033[1;31m`src/` may only contain TypeScript files.\n%s\033[0m%s\n' "$invalid_files" >&2;
  else
    printf '`src/` may only contain TypeScript files.\n%s\n' "$invalid_files" >&2;
  fi;
  exit 1;
fi;

npx dependency-cruiser .;
npx eslint --quiet .;
npx knip;
npx tsc --skipLibCheck;
npx vitest run;

# Semgrep
if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
  semgrep scan --matching-explanations --pro --quiet --strict .;
else
  (
    cd "$(git rev-parse --show-toplevel)";
    semgrep ci \
      --matching-explanations \
      --quiet \
      --subdir packages/authn;
  )
fi;
