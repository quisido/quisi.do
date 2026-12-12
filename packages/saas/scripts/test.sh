#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint . \
  --cache \
  --cache-location ./.cache/ \
  --quiet;

npx publint --strict;

npx vitest run;
