#!/usr/bin/env bash
set -euo pipefail

# Named volumes are created root-owned; hand the Claude home to the container user.
sudo chown node:node /home/node/.claude

# Node >= 25 no longer ships corepack, so install the pinned pnpm directly.
PNPM_VERSION="$(node -p "require('./package.json').packageManager.split('@')[1]")"
npm install -g "pnpm@${PNPM_VERSION}"

pnpm install --frozen-lockfile
