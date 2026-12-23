#!/usr/bin/env bash

set -Eeuo pipefail;

eslint --cache --cache-strategy content --fix --quiet .;
npx markdownlint --dot --fix --ignore-path ".gitignore" --quiet "**/*.md";

# Semgrep
if [[ -n "${SEMGREP_APP_TOKEN:-}" ]]; then
  semgrep scan --autofix --matching-explanations --pro --quiet --strict .;
else
  semgrep scan --autofix --matching-explanations --quiet --strict .;
fi;
