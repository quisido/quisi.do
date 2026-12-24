#!/usr/bin/env bash

set -Eeuo pipefail;

npm run test:shell;
npx dependency-cruiser --cache --cache-strategy content .;
npx eslint --cache --cache-strategy content --quiet .;
npx knip;
npx markdownlint --dot --ignore-path ".gitignore" --quiet "**/*.md";
npx tsc --skipLibCheck;
npx vitest run;

# Semgrep
if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
  semgrep scan \
    --config p/javascript \
    --config p/nodejs \
    --config p/secrets \
    --config p/typescript \
    --pro \
    --quiet \
    --strict \
    .;
else
  (
    cd "$(git rev-parse --show-toplevel)";
    semgrep ci \
      --matching-explanations \
      --quiet \
      --subdir packages/authn;
  )
fi;
