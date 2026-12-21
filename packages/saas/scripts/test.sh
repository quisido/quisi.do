#!/usr/bin/env bash

set -Eeuo pipefail;

npx dependency-cruiser --cache --cache-strategy content .;
npx eslint --cache --cache-location ./.cache/ --cache-strategy content --quiet .;
NODE_ENV=test npx knip;
npx publint --strict;
npx vitest run;
