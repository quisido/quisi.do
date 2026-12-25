#!/usr/bin/env bash

set -Eeuo pipefail;

for ws in $(npm query .workspace | node -pe "JSON.parse(fs.readFileSync(0)).map(({ name }) => name).join(' ')"); do
  printf "\n[%s] npm update\n" "$ws";
  npm --workspace "$ws" update || exit 1;
done

