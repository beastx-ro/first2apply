import { DOMParser, Element } from 'deno-dom-wasm';

import { JobSiteParseResult, ParsedJob } from './parserTypes.ts';

/**
 * Method used to parse a remoteio job page.
 *
 * Relies on the `data-testid` attributes, because the layout changes often. Each card has
 * a desktop and a mobile version of its content, the latter with `-mobile-` test ids.
 */
export function parseRemoteioJobs({ siteId, html }: { siteId: number; html: string }): JobSiteParseResult {
  const document = new DOMParser().parseFromString(html, 'text/html');
  if (!document) throw new Error('Could not parse html');

  const jobElements = Array.from(document.querySelectorAll('a[data-testid^="card-job-"]')) as Element[];
  if (jobElements.length === 0) {
    // Without this heading the list did not load, e.g. the "We're having some issues right now" page.
    const noResultsNode = document.querySelector('[data-testid="text-no-jobs-heading"]');
    return {
      jobs: [],
      listFound: !!noResultsNode,
      elementsCount: 0,
    };
  }

  const jobs = jobElements.map((el): ParsedJob | null => {
    const externalId = el.getAttribute('data-testid')?.trim();
    if (!externalId) return null;

    const externalUrl = toAbsoluteUrl(el.getAttribute('href'));
    if (!externalUrl) return null;

    const titleEl = el.querySelector('h3[data-testid^="text-job-title-"]');
    const title = titleEl?.textContent?.trim();
    if (!title) return null;

    const companyName = titleEl?.parentElement?.querySelector(':scope > p')?.textContent?.trim();
    if (!companyName) return null;

    // the logo is the only image with the company name as alt text, the others are country flags
    const logoEl = (Array.from(el.querySelectorAll('img')) as Element[]).find(
      (img) => img.getAttribute('alt')?.trim() === companyName,
    );
    const companyLogo = toAbsoluteUrl(logoEl?.getAttribute('src'));

    const location = el.querySelector('[data-testid^="tag-location-"]')?.textContent?.trim() || undefined;
    const salary = el.querySelector('[data-testid^="text-salary-"]')?.textContent?.trim() || undefined;

    const category = el.querySelector('[data-testid^="tag-category-"]')?.textContent?.trim();
    const timeAgo = el.querySelector('[data-testid^="text-time-"]')?.textContent?.trim();
    const tags = [category, timeAgo].filter((t): t is string => !!t);

    return {
      siteId,
      externalId,
      externalUrl,
      title,
      companyName,
      salary,
      companyLogo,
      jobType: 'remote',
      location,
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

function toAbsoluteUrl(url?: string | null): string | undefined {
  const trimmedUrl = url?.trim();
  if (!trimmedUrl) return undefined;

  return URL.canParse(trimmedUrl, 'https://remote.io') ? new URL(trimmedUrl, 'https://remote.io').href : undefined;
}
