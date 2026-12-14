#!/usr/bin/env bash

set -Eeuo pipefail;

find . -type d \( \
  -path "./coverage" -o \
  -path "./node_modules" -o \
  -path "./types" \
\) -prune -o -type f \( \
  -name "*.d.ts" -o \
  -name "*.d.ts.map" -o \
  -name "*.js" -o \
  -name "*.js.map" -o \
  -name "tsconfig.build.tsbuildinfo" \
\) -exec rm -f {} +;
