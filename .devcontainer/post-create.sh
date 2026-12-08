#!/usr/bin/env bash

set -Eeuo pipefail;

npm install --global \
  @openai/codex@latest \
  @opencode/cli@latest;

./scripts/install.sh;

npm run build;
