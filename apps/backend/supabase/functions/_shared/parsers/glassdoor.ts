import { DOMParser, Element } from 'deno-dom-wasm';

import { JobSiteParseResult, ParsedJob } from './parserTypes.ts';

/**
 * Method used to parse a glassdoor job page.
 * Glassdoor uses hashed css module class names (e.g. "JobsList_jobsList__lqjTr") which change between deploys,
 * so prefer data-test/id attributes and only match on the stable prefix of class names.
 */
export function parseGlassDoorJobs({ siteId, html }: { siteId: number; html: string }): JobSiteParseResult {
  const document = new DOMParser().parseFromString(html, 'text/html');
  if (!document) throw new Error('Could not parse html');

  // check if the list is empty first
  const noResultsNode = document.querySelector('[class*="ErrorPage_errorPageTitle"]');
  if (noResultsNode) {
    return {
      jobs: [],
      listFound: true,
      elementsCount: 0,
    };
  }

  const jobsList =
    document.querySelector('ul[class*="JobsList_jobsList"]') ??
    document.querySelector('[data-test="jobListing"]')?.parentElement;

  // when there are no results glassdoor shows a "similar jobs" section instead, make sure we don't parse it
  if (jobsList?.closest('[data-test="related-jobs-list"]')) {
    return {
      jobs: [],
      listFound: true,
      elementsCount: 0,
    };
  }

  if (!jobsList) {
    return {
      jobs: [],
      listFound: false,
      elementsCount: 0,
    };
  }

  const jobElements = Array.from(jobsList.querySelectorAll(':scope > li')) as Element[];

  const jobs = jobElements.map((el): ParsedJob | null => {
    const externalId = el.getAttribute('data-jobid')?.trim();
    if (!externalId) return null;

    const titleElement = el.querySelector(`#job-title-${externalId}`) ?? el.querySelector('[data-test="job-title"]');

    const externalUrl = titleElement?.getAttribute('href')?.trim();
    if (!externalUrl) return null;

    const title = titleElement?.textContent?.trim();
    if (!title) return null;

    const employerElement = el.querySelector(`#job-employer-${externalId}`);
    const companyLogoElement = employerElement?.querySelector('img');

    // the employer container also holds the rating, so read only the name element
    // and fall back to the logo alt text ("<Company> Logo")
    const companyName =
      employerElement?.querySelector('[class*="EmployerName"]')?.textContent?.trim() ||
      companyLogoElement
        ?.getAttribute('alt')
        ?.replace(/\s+logo$/i, '')
        .trim();
    if (!companyName) return null;

    const companyLogo = companyLogoElement?.getAttribute('src')?.trim() || undefined;

    const location = el.querySelector(`#job-location-${externalId}`)?.textContent?.trim() || undefined;

    // e.g. "$82K - $123K (Employer provided)" or "$67K - $123K (Glassdoor est.)"
    const salary =
      el
        .querySelector(`#job-salary-${externalId}`)
        ?.textContent?.replace(/\(.*?\)/g, '')
        .replace(/\s+/g, ' ')
        .trim() || undefined;

    return {
      siteId,
      externalId,
      externalUrl,
      title,
      companyName,
      companyLogo,
      location,
      salary,
      labels: [],
      tags: [],
    };
  });

  const validJobs = jobs.filter((job): job is ParsedJob => !!job);
  return {
    jobs: validJobs,
    listFound: true,
    elementsCount: jobElements.length,
  };
}
