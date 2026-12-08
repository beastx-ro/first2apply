#!/usr/bin/env bash
# Runs on every container start, so changes to the host env vars apply after a restart.
set -euo pipefail

# Git identity from the host's BEASTX_GIT_USER_NAME / BEASTX_GIT_USER_EMAIL.
if [[ -n "${BEASTX_GIT_USER_NAME:-}" ]]; then
  git config --global user.name "$BEASTX_GIT_USER_NAME"
fi
if [[ -n "${BEASTX_GIT_USER_EMAIL:-}" ]]; then
  git config --global user.email "$BEASTX_GIT_USER_EMAIL"
fi

# GitHub auth from the host's BEASTX_GH_TOKEN (exposed as GH_TOKEN, which gh reads).
# The empty helper drops any earlier helpers for github.com (e.g. VS Code's forwarded
# host credentials) so git always uses this token.
if [[ -n "${GH_TOKEN:-}" ]]; then
  git config --global --replace-all credential.https://github.com.helper ''
  git config --global --add credential.https://github.com.helper '!gh auth git-credential'
else
  git config --global --unset-all credential.https://github.com.helper || true
fi
