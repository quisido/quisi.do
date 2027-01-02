#!/usr/bin/env bash

set -Eeuo pipefail;

# GitHub Codespace doesn't recognize Yarn's signing keys.
# Since we use NPM, it's easier to just remove the Yarn package sources.
grep -rl dl.yarnpkg.com /etc/apt/sources.list.d/ | xargs -r sudo rm -v || true;

sudo apt-get update;

# AI agents
sudo apt-get install --yes \
  fd-find \
  ripgrep;

# canvas
sudo apt-get install --yes \
  build-essential \
  libcairo2-dev \
  libgif-dev \
  libjpeg-dev \
  libpango1.0-dev \
  librsvg2-dev;

# Codex
sudo apt-get install --yes \
  bubblewrap;

# Playwright
# Unable to locate package libxml2-16
sudo apt-get install --yes \
  libicu-dev \
  xvfb;

npm ci --no-audit --no-fund;
npx modern-web-guidance@latest update;
sudo npx playwright install-deps;
sudo npx playwright install;
pipx install semgrep;
