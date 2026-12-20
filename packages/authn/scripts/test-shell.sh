#!/usr/bin/env bash

set -Eeuo pipefail;

# Enforce that `src/` does not contain symlinks.
src_symlinks=();
if [[ -L src ]]; then
  src_symlinks+=(src);
elif [[ -d src ]]; then
  while IFS= read -r -d '' symlink; do
    src_symlinks+=("$symlink");
  done < <(find src -mindepth 1 -type l -print0);
fi;
if (( ${#src_symlinks[@]} )); then
  invalid_links=$(printf '• %s\n' "${src_symlinks[@]}");
  if [[ "${GITHUB_ACTIONS:-}" == "true" ]]; then
    printf '::error title=Invalid symlinks::`src/` may not contain symlinks.%%0A%s\n' "$(printf '%s' "$invalid_links" | sed ':a;N;$!ba;s/%/%25/g;s/\n/%0A/g;s/\r/%0D/g')";
  elif [[ -t 2 && -z "${NO_COLOR:-}" ]]; then
    printf '\033[1;31m`src/` may not contain symlinks.\n%s\033[0m%s\n' "$invalid_links" >&2;
  else
    printf '`src/` may not contain symlinks.\n%s\n' "$invalid_links" >&2;
  fi;
  exit 1;
fi;

# Enforce that `src/` only contains TypeScript files.
invalid_files=$(find src/ -type f ! -name "*.ts" | sed 's/^/• /');
if [ -n "$invalid_files" ]; then
  if [[ "${GITHUB_ACTIONS:-}" == "true" ]]; then
    printf '::error title=Invalid file extensions::`src/` may only contain TypeScript files.%%0A%s\n' "$(printf '%s' "$invalid_files" | sed ':a;N;$!ba;s/%/%25/g;s/\n/%0A/g;s/\r/%0D/g')";
  elif [[ -t 2 && -z "${NO_COLOR:-}" ]]; then
    printf '\033[1;31m`src/` may only contain TypeScript files.\n%s\033[0m%s\n' "$invalid_files" >&2;
  else
    printf '`src/` may only contain TypeScript files.\n%s\n' "$invalid_files" >&2;
  fi;
  exit 1;
fi;
