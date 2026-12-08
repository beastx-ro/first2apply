import { JobType } from '@first2apply/core';
import { DOMParser, Element } from 'deno-dom-wasm';
import turndown from 'turndown';

import { JobSiteParseResult, ParsedJob } from './parserTypes.ts';

const turndownService = new turndown({
  bulletListMarker: '-',
  codeBlockStyle: 'fenced',
});

/**
 * Method used to parse a robert half job list page.
 *
 * Job cards are server rendered as `<rhcl-job-card>` elements inside `#joblistings`.
 * Job details live in slotted children: `<a slot="headline">` for the title and url, and
 * `<li data-subslot="...">` / `<span data-subslot="...">` for location, salary, etc.
 * Older markup kept the same details as attributes on the card itself, which is still
 * supported as a fallback.
 */
export function parseRobertHalfJobs({ siteId, html }: { siteId: number; html: string }): JobSiteParseResult {
  const document = new DOMParser().parseFromString(html, 'text/html');
  if (!document) throw new Error('Could not parse html');

  const jobsList =
    document.querySelector('#joblistings') ??
    document.querySelector('rhcl-job-card')?.parentElement?.parentElement?.parentElement;
  const jobElements = jobsList ? (Array.from(jobsList.querySelectorAll('rhcl-job-card')) as Element[]) : [];

  if (jobElements.length === 0) {
    const isEmptyResult =
      !!document.querySelector('rhcl-pagination[total-items="0"]') ||
      !!document.querySelector(`rhcl-block-copy[component-title="No matching jobs found"]`);

    return {
      jobs: [],
      listFound: isEmptyResult,
      elementsCount: 0,
    };
  }

  const jobs = jobElements.map((el): ParsedJob | null => {
    const externalId = el.getAttribute('job-id')?.trim();
    if (!externalId) return null;

    const headlineLink = el.querySelector('a[slot="headline"]');

    const externalUrl = (headlineLink?.getAttribute('href') ?? el.getAttribute('destination'))?.trim();
    if (!externalUrl) return null;

    const title = (headlineLink?.textContent ?? el.getAttribute('headline'))?.trim();
    if (!title) return null;

    const companyName = 'N/A';

    const location = getField(el, 'location');

    const salaryMin = getField(el, 'salary-min');
    const salaryMax = getField(el, 'salary-max');
    const salaryCurrency = getField(el, 'salary-currency');
    const salaryPeriod = getField(el, 'salary-period');
    let salary = undefined;
    if (salaryMin && salaryMax && salaryMax !== '0' && salaryMin !== '0') {
      const isHourly = salaryPeriod?.toLowerCase().includes('hour');
      const formatValue = (value: string) => {
        const denominator = isHourly ? 1 : 1000;
        const suffix = isHourly ? '' : 'k';
        return `${parseFloat(value) / denominator}${suffix}`;
      };
      salary = `${salaryCurrency ?? ''} ${formatValue(salaryMin)} - ${formatValue(salaryMax)} ${salaryPeriod ?? ''}`.trim();
    }

    const worksite = getField(el, 'worksite')?.toLowerCase();
    const jobType: JobType | undefined = worksite?.includes('remote')
      ? 'remote'
      : worksite?.includes('hybrid')
        ? 'hybrid'
        : worksite?.includes('onsite')
          ? 'onsite'
          : undefined;

    // the copy is html encoded as text (e.g. "&lt;br&gt;"), so the text content is html we can convert to markdown
    const copy = getField(el, 'copy');
    const description = copy ? turndownService.turndown(copy) : undefined;

    const type = getField(el, 'type');
    const tags = type ? [type] : [];

    return {
      siteId,
      externalId,
      externalUrl,
      title,
      companyName,
      location,
      salary,
      jobType,
      description,
      tags,
      labels: [],
    };
  });

  const validJobs = jobs.filter((job): job is ParsedJob => !!job);
  return {
    jobs: validJobs,
    listFound: true,
    elementsCount: jobElements.length,
  };
}

/**
 * Read a job card field, either from its `data-subslot` child or from the legacy card attribute.
 */
function getField(card: Element, name: string): string | undefined {
  const value = card.querySelector(`[data-subslot="${name}"]`)?.textContent ?? card.getAttribute(name);
  return value?.trim() || undefined;
}
