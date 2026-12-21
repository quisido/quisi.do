#!/usr/bin/env bash

set -Eeuo pipefail;

npx eslint --cache --cache-strategy content --quiet .;
npx markdownlint --dot --ignore "**/node_modules/**" --ignore-path ".gitignore" "**/*.md";
npx vitest run;

for ws in $(npm query .workspace | node -pe "JSON.parse(fs.readFileSync(0)).map(({ name }) => name).join(' ')"); do
  echo "Testing workspace: $ws";
  npm --workspace="$ws" test || exit 1;
  echo "";
done
