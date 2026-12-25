#!/usr/bin/env bash
set -Eeuo pipefail;

npx --workspace saas \
  datadog-ci sourcemaps upload _site \
  --minified-path-prefix=https://quisi.do/_site \
  --release-version="$RELEASE_VERSION" \
  --service=quisi.do;
