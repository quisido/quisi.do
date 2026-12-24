#!/usr/bin/env bash

set -Eeuo pipefail;

usage() {
  cat <<EOF
Usage: quactory <command>

Commands:
  fix   Automatically fix linting issues
  test  Run linting, type checking, and unit tests

Options:
  -h, --help     Show this help message
  -v, --version  Show the version of quactory
EOF
}

QUACTORY_SCRIPTS="$(dirname "$(realpath "${BASH_SOURCE[0]}")")";
case "${1:-}" in
  # quactory fix
  fix)
    bash "${QUACTORY_SCRIPTS}/fix.sh";
    ;;

  # quactory test
  test)
    npx dependency-cruiser --cache --cache-strategy content .;
    npx eslint --cache --cache-strategy content --quiet .;
    npx knip;
    npx markdownlint --dot --ignore-path ".gitignore" --quiet "**/*.md";
    npx tsc;
    npx vitest run;
    ;;

  # quactory --help
  -h|--help)
    usage;
    ;;

  # quactory --version
  -v|--version)
    node -p "require(process.argv[1]).version" "${QUACTORY_SCRIPTS}/../package.json";
    ;;

  # quactory
  *)
    usage;
    ;;
esac;
