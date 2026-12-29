#!/usr/bin/env bash
set -euo pipefail

# Named volumes are created root-owned; hand the Claude and Codex homes to the container user.
sudo chown node:node /home/node/.claude /home/node/.codex

# Node >= 25 no longer ships corepack, so install the pinned pnpm directly.
PNPM_VERSION="$(node -p "require('./package.json').packageManager.split('@')[1]")"
npm install -g "pnpm@${PNPM_VERSION}"

# Codex CLI (Claude Code comes from its devcontainer feature).
npm install -g @openai/codex

# Codex's own sandbox needs user namespaces, which Docker blocks, so turn it off: the container is
# the boundary. Only written when there is no config yet, so later edits in the volume are kept.
CODEX_CONFIG=/home/node/.codex/config.toml
if [[ ! -e "$CODEX_CONFIG" ]]; then
  echo 'sandbox_mode = "danger-full-access"' > "$CODEX_CONFIG"
fi

pnpm install --frozen-lockfile

# Deno is used to typecheck and test the Supabase edge functions (apps/backend).
# Keep the major version in step with deno_version in apps/backend/supabase/config.toml.
# Installed into ~/.deno; devcontainer.json adds ~/.deno/bin to PATH.
DENO_VERSION="v2.9.8"
curl -fsSL https://deno.land/install.sh | sh -s -- -y --no-modify-path "${DENO_VERSION}"

# Headless Chromium (plus its system libraries)
# job board pages the way the desktop app sees them. Used when fixing parsers.
pnpm exec playwright install --with-deps chromium
