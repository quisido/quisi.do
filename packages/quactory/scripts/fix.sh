#!/usr/bin/env bash

set -Eeuo pipefail;

eslint --cache --cache-strategy content --fix --quiet .;
npx markdownlint --dot --fix --ignore-path ".gitignore" --quiet "**/*.md";

# Semgrep
if semgrep show identity >/dev/null 2>&1; then
  semgrep scan \
    --autofix \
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
    --autofix \
    --config p/javascript \
    --config p/nodejs \
    --config p/secrets \
    --config p/typescript \
    --quiet \
    --strict \
    .;
fi;
