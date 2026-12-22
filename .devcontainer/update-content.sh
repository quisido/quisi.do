#!/usr/bin/env bash

set -Eeuo pipefail;

# Disable read/write.
sudo setfacl --modify u:agent:--- --recursive "${PWD}"
sudo setfacl --default --modify u:agent:--- --recursive "${PWD}"

# Enable read.
for PATH in .env .env.local secrets; do
  sudo setfacl --modify u:agent:rX --recursive "${PWD}/$PATH";
  if [ -d "${PWD}/$PATH" ]; then
    sudo setfacl --default --modify u:agent:rX --recursive "${PWD}/$PATH"
  fi
done

# Enable write.
for PATH in .env .env.local secrets; do
  sudo setfacl --modify u:agent:rwX --recursive "${PWD}/$PATH"
  if [ -d "${PWD}/$PATH" ]; then
    sudo setfacl --default --modify u:agent:rwX --recursive "${PWD}/$PATH"
  fi
done

# Install
npm install --global @opencode/cli@latest;
./scripts/install.sh;

# Build
npm run build;
