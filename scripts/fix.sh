#!/usr/bin/env bash

set -Eeuo pipefail;

npx quactory fix;

for ws in $(npm query .workspace | node -pe "JSON.parse(fs.readFileSync(0)).map(({ name }) => name).join(' ')"); do
  printf "\n[%s] npm run fix\n" "$ws";
  npm --workspace "$ws" run fix || exit 1;
done
