#!/usr/bin/env bash

set -Eeuo pipefail;

rm -rf coverage;

find . -type d \( \
  -path "./node_modules" -o \
  -path "./types" \
\) -prune -o -type f \( \
  -name "*.d.ts" -o \
  -name "*.d.ts.map" -o \
  -name "*.js" -o \
  -name "*.js.map" -o \
  -name "tsconfig.build.tsbuildinfo" \
\) -exec rm -f {} +;
