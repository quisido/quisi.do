#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint . --fix --quiet;
npm --workspaces run fix;
