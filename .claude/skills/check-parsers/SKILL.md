---
name: check-parsers
description: Check in Mezmo whether the job board parsers are healthy. Searches the scan-urls logs for every SiteProvider and reports which providers find jobs, which only find 0 jobs, and which fail to parse. Use when asked to check, monitor or audit the parsers / job site scraping. Optional argument: time window (default "last 24 hours"), e.g. "last 7 days".
---

# Check job board parsers

Report how each job site parser is doing, based on the `scan-urls` edge function logs in Mezmo.

Time window: `$ARGUMENTS`, or the last 24 hours if no argument is given. Call `mcp__mezmo__get_current_time` and pass the window to every query as `from_time` / `to_time` (RFC3339), so all numbers cover the same range.

## 1. Get the providers

Read the `SiteProvider` enum in `libraries/core/src/types.ts` and use every value (e.g. `linkedin`, `robertHalf`, `custom`). Read it each time; do not use a hardcoded list, providers get added.

## 2. What the logs look like

For every scanned link, `apps/backend/supabase/functions/scan-urls/index.ts` logs, prefixed with `[<provider>]`:

- `[<provider>] found <N> jobs from link <linkId>`: once per scan.
- `[<provider>] successfully parsed jobs list for link <linkId>`: the parser found the job list (it can still be legitimately empty).
- `[<provider>] no jobs found for <linkId>, this might indicate a problem with the parser`: ERROR. Only logged on the last retry and only while the link has fewer than 5 consecutive failures, so it under-counts failures. Not logged for `echojobs`.

A scan with no "successfully parsed" line is a parse failure (the parser could not find the job list). Mezmo lowercases `_line` values in group results (`[roberthalf]`), but queries are case-insensitive.

## 3. Query each provider

The log lines carry the provider in `_meta.provider`, so get every provider's counts from one call per metric: `mcp__mezmo__group_logs_by_field` with `field: "_meta.provider"`, `aggregation: "count"`, `limit: 50`. Do not send one query per provider: Mezmo rate-limits (429 `ETOOMANY`) after about 10 parallel calls.

| Metric | query |
| --- | --- |
| scans | `app:first2apply "jobs from link"` |
| zero-job scans | `app:first2apply "found 0 jobs"` |
| successful parses | `app:first2apply "successfully parsed jobs list"` |
| parser errors | `app:first2apply "this might indicate a problem with the parser"` |

A provider missing from a result has a count of 0. Providers from the enum missing from the scans result are "No data".

If you need to check a single provider, quote the bracketed name so it is matched as a phrase, e.g. `app:first2apply "[robertHalf]" "found 0 jobs"`, and read `total` from a `field: "level"` grouping.

Do not group by `_line` to count scans: it returns one bucket per link and per job count, which is far too many for big providers like LinkedIn.

For the details, group the parser errors query by `_line` (gives `[provider] no jobs found for <linkId>`) and by `_meta.url` (gives the failing URLs), `limit: 40`.

## 4. Classify

Derive per provider:

- **scans with jobs** = scans − zero-job scans
- **parse failures** = scans − successful parses
- **failure rate** = parse failures / scans

Status:

- **Broken**: scans > 0 and scans with jobs = 0, or failure rate ≥ 50%. The parser is most likely out of date with the site's markup.
- **Degraded**: failure rate between 10% and 50%, or parser errors logged for several different links.
- **Healthy**: finds jobs and failure rate < 10%. Some zero-job scans are normal (narrow searches, "posted in the last 24h" filters).
- **No data**: no scans in the window (no active links, or the site is deprecated and skipped). Not a problem by itself; say so instead of guessing.

## 5. Report

Reply with one table, worst status first:

| Provider | Status | Scans | With jobs | Zero jobs | Parse failures (rate) | Parser errors |

Below it, for every Broken or Degraded provider, list the affected link ids (from the error lines, or by grouping `_line` on `app:first2apply "[<provider>]" "found 0 jobs"` with a small limit) and one example URL from `_meta.url` on an error line, if any. To look at one in detail, `mcp__mezmo__deduplicate_logs_relative_time` with the provider's error query gives the full log entry.

Do not include user emails or user ids from the log metadata in the report.

Finish with a short list of next steps, e.g. "robertHalf: fetch a failing URL and compare with the selectors in `apps/backend/supabase/functions/_shared/parsers/robertHalf.ts`". Parsers live in `apps/backend/supabase/functions/_shared/parsers/` or, for older ones, in `apps/backend/supabase/functions/_shared/jobListParser.ts`.

This skill only reads logs: do not change code or run Supabase commands as part of it.
