---
name: verify-parsers
description: Check whether the job board parsers still work against the live sites. Renders a real search page for each provider in headless Chromium (the way the desktop app sees it) and runs the deployed parser code on it. Use to confirm a parser is broken, to get fresh HTML for fixing one, or to check a fix against the live site. Optional arguments - providers to check (default all), or provider=url pairs.
---

# Verify job board parsers against live sites

`/check-parsers` shows what production sees, from the Mezmo logs. This skill checks the live sites directly: it renders a page per provider and runs the parser on it.

Arguments: `$ARGUMENTS`. They can be empty (check every provider in `sample-urls.json`), a list of providers (`robertHalf remoteio`), or `provider=url` pairs to check a specific page, e.g. a failing URL from `/check-parsers`.

## Files in this skill

- `verify.sh [--out <dir>] [provider[=url] ...]`: renders and parses each provider, then prints one tab-separated line per provider. Rendered pages and full results are kept in the `--out` dir.
- `render-page.mjs <url> --out page.html [--wait-for <selector>] [--scroll N]`: renders one page in headless Chromium the way the desktop app does (`apps/desktopProbe/src/server/htmlDownloader.ts`): load, scroll every scrollable element N times (default 3) 2 seconds apart, then save `document.documentElement.innerHTML`.
- `run-parser.ts <provider> <page.html> [--jobs N]`: runs `parseSiteJobsList` from `apps/backend/supabase/functions/_shared/jobListParser.ts` (the same dispatch scan-urls uses) on a saved page and prints JSON: `parseFailed`, `listFound`, `elementsCount`, `validJobs`, `droppedElements`, `missingFields` and N sample jobs. Run it from the repo root with `deno run -A --no-lock --config apps/backend/supabase/functions/deno.json .claude/skills/verify-parsers/run-parser.ts ...`.
- `sample-urls.json`: one public search URL per provider. Update it when a sample URL stops working (404, redirect to a landing page).

Requirements: Deno (`~/.deno/bin/deno`) and Playwright's Chromium. Both are installed by `.devcontainer/post-create.sh`. If Chromium is missing, run `pnpm exec playwright install --with-deps chromium` from the repo root.

## Steps

1. Run `.claude/skills/verify-parsers/verify.sh --out <scratchpad dir> $ARGUMENTS` from the repo root. Expect about 15 to 30 seconds per provider; for all providers, use a timeout of 10 minutes.
2. For each provider, classify the line:
   - **OK**: the parser found the list and parsed jobs.
   - **Broken**: the page loaded with real job content (HTTP 200, a results title), but the status is `FAILED`. The parser no longer matches the markup.
   - **Partly broken**: OK, but many elements are dropped (`elements` well above `validJobs`), or a field is missing on every job although the parser code does set it. Check the parser first: some parsers never extract some fields (e.g. `companyLogo`, `description`), and that is expected.
   - **Blocked**: HTTP 403/429, a title like "Just a moment...", a CAPTCHA/Turnstile page, a site error page, or `RENDER_FAILED` from a timeout. The site refused or ignored headless Chromium, so the parser can't be checked from here. This does not mean the desktop app is blocked, since it uses regular Electron windows.
   - **Bad sample**: 404 or a redirect to an unrelated page. Fix the URL in `sample-urls.json` and re-run that provider.
3. To tell Broken from Blocked, open the saved `<provider>.html` and look at the visible text and title.
4. Report one table, worst status first: provider, status, HTTP status, elements, valid jobs, notes. Then add next steps for anything Broken or Partly broken.

Do not try to get around bot protection (CAPTCHAs, Turnstile, Cloudflare challenges, hiding automation flags). For a Blocked provider, ask the user to save the page from their own browser instead. They can open the search, wait for the jobs to load, run `copy(document.documentElement.innerHTML)` in the DevTools console and paste the result into a file. That gives the same HTML the desktop app sends.

## Fixing a broken parser

1. Use the rendered page, or the user's saved page, as a fixture: `apps/backend/supabase/functions/_shared/__fixtures__/jobBoards/<provider>.html`. Also save a no-results search as `<provider>-no-results.html`. Remove anything personal from the HTML first (names, emails, account menus).
2. Find what changed. Compare the parser's selectors with the new markup; `deno-dom` (`deno-dom-wasm`) is the DOM implementation, so test selectors with it, not with a browser. Prefer stable hooks such as `id`s, `data-testid`/`data-*` attributes and custom element names over nesting depth (`:nth-child`) and hashed class names.
3. Fix the parser. Newer parsers live in `apps/backend/supabase/functions/_shared/parsers/<provider>.ts`. Older ones are still in `_shared/jobListParser.ts`; when fixing one of those, move it into `parsers/` like the others. Make empty result pages return `listFound: true` with no jobs, or scan-urls counts them as failures.
4. Add or update tests in `apps/backend/supabase/functions/_shared/jobListParser.test.ts`: a results page (count, first job's fields) and the no-results page. Run them with `deno test -A _shared/jobListParser.test.ts` from `apps/backend/supabase/functions`.
5. Check the fix with `run-parser.ts` on the fixture, and with `verify.sh <provider>` against the live site.

## Known as of 2026-12-08

- `indeed`: Cloudflare challenge for headless Chromium (403, "Just a moment...").
- `remoteio`: the site's API needs Cloudflare Turnstile, so headless Chromium gets the site's error page ("We're having some issues right now").
- `flexjobs`: no response from this dev container, even with curl.
- `talent`: page loads, but the parser doesn't find the list. No production links were scanned for it in Mezmo.
- `custom` is parsed by an LLM and isn't supported by `run-parser.ts`. Deprecated sites (`bestjobs`, `echojobs`, `naukri`, `zipRecruiter`) have no sample URL.
