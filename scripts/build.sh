#!/usr/bin/env bash

set -Eeuo pipefail;

# Build Webhint connector and formatters.
npx tsc --build tsconfig.build.json;

npm --workspace quactory run build;
npm --workspace quactory link;
npm --workspace quisido run build;
npm --workspace quisido link;
npm --workspaces run build;
