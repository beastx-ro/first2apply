/**
 * Run a job board parser on a saved HTML page and print a summary.
 *
 * Uses the same dispatch as the scan-urls edge function (parseSiteJobsList), so it runs exactly
 * the parser code that gets deployed.
 *
 * Usage (from the repo root):
 *   deno run -A --no-lock --config apps/backend/supabase/functions/deno.json \
 *     .claude/skills/verify-parsers/run-parser.ts <provider> <page.html> [--jobs N]
 *
 * <provider> is a SiteProvider value (e.g. robertHalf). Exits with code 1 when the parse counts
 * as failed for scan-urls (list not found, or elements found but no valid jobs).
 */
import { JobSite, SiteProvider } from '@first2apply/core';
import { parseArgs } from 'jsr:@std/cli/parse-args';

// jobListParser.ts pulls in openAI.ts, which validates the edge function env when it's imported.
// The parsers don't use it, so set a placeholder for the required variable before importing.
if (!Deno.env.get('F2A_WEBHOOK_SECRET')) Deno.env.set('F2A_WEBHOOK_SECRET', 'unused-by-parsers');
const { parseSiteJobsList } = await import('../../../apps/backend/supabase/functions/_shared/jobListParser.ts');

// parser logs go to stderr so stdout stays a single JSON document
const stderrLogger = {
  debug: (message: string, data?: unknown) => console.error(message, data ?? ''),
  info: (message: string, data?: unknown) => console.error(message, data ?? ''),
  error: (message: string, data?: unknown) => console.error(message, data ?? ''),
  addMeta: () => {},
  flush: () => {},
};

const args = parseArgs(Deno.args, { string: ['jobs'], default: { jobs: '3' } });
const [provider, htmlPath] = args._.map(String);

if (!provider || !htmlPath) {
  console.error('usage: run-parser.ts <provider> <page.html> [--jobs N]');
  Deno.exit(2);
}
if (!Object.values(SiteProvider).includes(provider as SiteProvider)) {
  console.error(`unknown provider "${provider}", expected one of: ${Object.values(SiteProvider).join(', ')}`);
  Deno.exit(2);
}
if (provider === SiteProvider.custom) {
  console.error('the custom provider is parsed by an LLM and needs a database and API keys; not supported here');
  Deno.exit(2);
}

const html = await Deno.readTextFile(htmlPath);
const site = { id: 0, provider } as JobSite;

const result = await parseSiteJobsList({
  site,
  html,
  url: '',
  logger: stderrLogger,
  // only used by the custom (LLM) parser, which is rejected above
  supabaseAdminClient: null as never,
  user: null as never,
});

const { jobs, listFound, elementsCount } = result;
// same rule as parseJobsListUrl in jobListParser.ts
const parseFailed = !listFound || (elementsCount > 0 && jobs.length === 0);

// how many parsed jobs are missing each optional field: a field missing on every job usually
// means its selector broke while the rest of the card still parses
const optionalFields = ['location', 'salary', 'jobType', 'companyLogo', 'description'] as const;
const missingFields = Object.fromEntries(
  optionalFields.map((field) => [field, jobs.filter((job) => !job[field]).length]),
);

console.log(
  JSON.stringify(
    {
      provider,
      parseFailed,
      listFound,
      elementsCount,
      validJobs: jobs.length,
      droppedElements: elementsCount - jobs.length,
      missingFields,
      sampleJobs: jobs.slice(0, Number(args.jobs)).map((job) => ({
        ...job,
        description: job.description ? `${job.description.slice(0, 120)}…` : undefined,
      })),
    },
    null,
    2,
  ),
);

if (parseFailed) Deno.exit(1);
