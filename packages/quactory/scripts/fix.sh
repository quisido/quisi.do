#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint --cache --fix --quiet .;
npx markdownlint-cli2 --fix "**/*.md";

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
