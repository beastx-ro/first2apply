import { DOMParser, Element } from 'deno-dom-wasm';

import { JobSiteParseResult, ParsedJob } from './parserTypes.ts';

/**
 * Method used to parse a weworkremotely job page.
 */
export function parseWeWorkRemotelyJobs({ siteId, html }: { siteId: number; html: string }): JobSiteParseResult {
  const document = new DOMParser().parseFromString(html, 'text/html');
  if (!document) throw new Error('Could not parse html');

  // check if the list is empty first
  const noResultsNode = document.querySelector('.no_results') || document.querySelector('.advanced_no_results');
  if (noResultsNode) {
    return {
      jobs: [],
      listFound: true,
      elementsCount: 0,
    };
  }

  const jobsLists = Array.from(document.querySelectorAll('section.jobs')) as Element[];
  if (!jobsLists.length) {
    return {
      jobs: [],
      listFound: false,
      elementsCount: 0,
    };
  }

  // Job cards are `li.new-listing-container`. Sponsored ads use the same card markup
  // but are marked with `listing-ad`, and link to a click-tracking url that changes on
  // every page load, so they must be skipped or each scan would add them as new jobs.
  const jobElements = jobsLists
    .flatMap((list) => Array.from(list.querySelectorAll('li.new-listing-container')) as Element[])
    .filter((el) => !el.classList.contains('listing-ad'));

  const jobs = jobElements.map((el): ParsedJob | null => {
    const linkToJob = el.querySelector(':scope > a');
    if (!linkToJob) return null;

    const href = linkToJob.getAttribute('href')?.trim();
    if (!href?.startsWith('/remote-jobs/')) return null;

    const externalId = href.split('?')[0].split('/').filter(Boolean).pop();
    if (!externalId) return null;

    const externalUrl = `https://weworkremotely.com${href}`;

    const title = linkToJob.querySelector('.new-listing__header__title')?.textContent?.trim();
    if (!title) return null;

    const companyName = linkToJob.querySelector('.new-listing__company-name')?.textContent?.trim();
    if (!companyName) return null;

    // style="background-image:url(https://we-work-remotely.imgix.net/logos/0171/7476/logo.gif?ixlib=rails-4.0.0&w=50&h=50&...)"
    const logoStyle =
      el.querySelector('.tooltip--flag-logo__flag-logo')?.getAttribute('style') ??
      el.querySelector('div.tooltip > a > div')?.getAttribute('style');
    const companyLogo = logoStyle?.match(/background-image:\s*url\(['"]?([^'")]+)['"]?\)/i)?.[1]?.trim() || undefined;

    const location = linkToJob
      .querySelector('.new-listing__company-headquarters')
      ?.textContent?.trim()
      .split('/')
      .map((s) =>
        s
          .trim()
          .replace(/only/i, '')
          .replace(/anywhere in the world/i, 'worldwide')
          .trim(),
      )
      .join('/');

    const tags = Array.from(el.querySelectorAll('.new-listing__categories__category')).map(
      (t) => t.textContent?.trim() || '',
    );

    return {
      siteId,
      externalId,
      externalUrl,
      title,
      companyName,
      companyLogo,
      jobType: 'remote',
      location,
      labels: [],
      tags,
    };
  });

  const validJobs = jobs.filter((job): job is ParsedJob => !!job);
  const uniqueJobsIds = [...new Set(validJobs.map((job) => job.externalId))];
  const uniqueJobs = uniqueJobsIds.map((id) => validJobs.find((job) => job.externalId === id)!);

  return {
    jobs: uniqueJobs,
    listFound: true,
    elementsCount: jobElements.length,
  };
}
