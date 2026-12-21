#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint \
  --cache \
  --cache-location ./.cache/ \
  --cache-strategy content \
  --quiet \
  .;

npx markdownlint \
  --dot \
  --ignore "**/node_modules/**" \
  --ignore-path ".gitignore" \
  "**/*.md";

npx vitest run;

npm --workspaces run test;
