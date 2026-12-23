#!/usr/bin/env bash

set -Eeuo pipefail;

npx dependency-cruiser --cache --cache-strategy content .;
npx eslint --cache --cache-strategy content --quiet .;
npx knip;
npx markdownlint --dot --ignore-path ".gitignore" --quiet "**/*.md";
npx vitest run --coverage.enabled false;
