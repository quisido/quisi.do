#!/usr/bin/env bash

set -Eeuo pipefail;

eslint . --fix --quiet;

# Semgrep
if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
  semgrep scan --autofix --matching-explanations --pro --quiet --strict .;
else
  semgrep scan --autofix --matching-explanations --quiet --strict .;
fi;
