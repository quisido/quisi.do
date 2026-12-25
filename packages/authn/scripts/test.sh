#!/usr/bin/env bash

set -Eeuo pipefail;

npm run test:shell;
npx quactory test;
