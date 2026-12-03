#!/usr/bin/env bash

set -Eeuo pipefail;

./scripts/install.sh;
npm run build;
