#!/usr/bin/env bash
set -Eeuo pipefail;

npx --workspace $WORKSPACE \
  wrangler deploy src/index.ts \
  --env production \
  --outdir dist;
