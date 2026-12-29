#!/usr/bin/env bash
# Render live job board pages and run the matching parser on each.
#
# Usage (from anywhere in the repo):
#   .claude/skills/verify-parsers/verify.sh [--out <dir>] [provider[=url] ...]
#
# With no providers, checks every provider in sample-urls.json. `provider=url` checks a specific
# url instead of the sample one. Rendered pages are kept in --out (default: a new temp dir) as
# <provider>.html, next to <provider>.json (run-parser output) and <provider>.render.json.
# Prints one tab-separated line per provider:
#   provider  status  http  title  listFound  elements  validJobs  missingFields
set -uo pipefail

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SKILL_DIR}/../../.." && pwd)"
DENO="$(command -v deno || echo "${HOME}/.deno/bin/deno")"

OUT_DIR=""
TARGETS=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    --out) OUT_DIR="$2"; shift 2 ;;
    *) TARGETS+=("$1"); shift ;;
  esac
done
OUT_DIR="${OUT_DIR:-$(mktemp -d -t verify-parsers-XXXXXX)}"
mkdir -p "${OUT_DIR}"

if [[ ${#TARGETS[@]} -eq 0 ]]; then
  mapfile -t TARGETS < <(node -e "console.log(Object.keys(require('${SKILL_DIR}/sample-urls.json')).join('\n'))")
fi

echo "pages saved in ${OUT_DIR}" >&2
printf 'provider\tstatus\thttp\ttitle\tlistFound\telements\tvalidJobs\tmissingFields\n'

for target in "${TARGETS[@]}"; do
  provider="${target%%=*}"
  url=""
  [[ "${target}" == *=* ]] && url="${target#*=}"
  if [[ -z "${url}" ]]; then
    url="$(node -e "console.log(require('${SKILL_DIR}/sample-urls.json')[process.argv[1]] ?? '')" "${provider}")"
  fi
  if [[ -z "${url}" ]]; then
    printf '%s\tNO_URL\t\t\t\t\t\t\n' "${provider}"
    continue
  fi

  html="${OUT_DIR}/${provider}.html"
  if ! timeout 180 node "${SKILL_DIR}/render-page.mjs" "${url}" --out "${html}" \
    >"${OUT_DIR}/${provider}.render.json" 2>"${OUT_DIR}/${provider}.render.err"; then
    printf '%s\tRENDER_FAILED\t\t%s\t\t\t\t\n' "${provider}" "$(tail -c 200 "${OUT_DIR}/${provider}.render.err" | tr '\n\t' '  ')"
    continue
  fi

  (cd "${REPO_ROOT}" && "${DENO}" run -A --no-lock --config apps/backend/supabase/functions/deno.json \
    "${SKILL_DIR}/run-parser.ts" "${provider}" "${html}" --jobs 3 \
    >"${OUT_DIR}/${provider}.json" 2>"${OUT_DIR}/${provider}.parse.err")

  node -e '
    const fs = require("fs");
    const [provider, renderFile, parseFile] = process.argv.slice(1);
    const render = JSON.parse(fs.readFileSync(renderFile, "utf8"));
    let parsed;
    try { parsed = JSON.parse(fs.readFileSync(parseFile, "utf8")); } catch { parsed = null; }
    const missing = parsed ? Object.entries(parsed.missingFields).filter(([, n]) => n > 0).map(([f, n]) => `${f}:${n}`).join(",") : "";
    const status = !parsed ? "PARSE_ERROR" : parsed.parseFailed ? "FAILED" : "OK";
    console.log([provider, status, render.status, (render.title ?? "").slice(0, 50), parsed?.listFound ?? "", parsed?.elementsCount ?? "", parsed?.validJobs ?? "", missing].join("\t"));
  ' "${provider}" "${OUT_DIR}/${provider}.render.json" "${OUT_DIR}/${provider}.json"
done
