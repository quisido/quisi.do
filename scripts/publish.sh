#!/usr/bin/env bash

set -Eeuo pipefail;

for ws in $(npm query .workspace | node -pe "JSON.parse(fs.readFileSync(0)).filter(({ private }) => !private).map(({ name }) => name).join(' ')"); do
  printf "\n[%s] npm publish\n" "$ws";
  npm --workspace "$ws" publish || true;
done
