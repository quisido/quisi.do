#!/usr/bin/env bash

set -Eeuo pipefail;

npx dependency-cruiser --cache --cache-strategy content .;
npx eslint --cache --cache-strategy content --quiet .;
npx knip;
npx markdownlint --dot --ignore-path ".gitignore" --quiet "**/*.md";
npx tsc --noEmit;
npx vitest run;

# Semgrep
if semgrep show identity >/dev/null 2>&1; then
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
  semgrep scan \
    --config p/javascript \
    --config p/nodejs \
    --config p/secrets \
    --config p/typescript \
    --quiet \
    --strict \
    .;
fi;
