#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint .;
# Since build files are sibling to source files, Knip resolves TypeScript's `.js` imports literally.
npm run clean && npx knip && npm run build;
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
