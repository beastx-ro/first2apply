import { DOMParser, Element } from 'deno-dom-wasm';

import { JobSiteParseResult, ParsedJob } from './parserTypes.ts';

/**
 * Method used to parse a remotive job page.
 */
export function parseRemotiveJobs({ siteId, html }: { siteId: number; html: string }): JobSiteParseResult {
  const document = new DOMParser().parseFromString(html, 'text/html');
  if (!document) throw new Error('Could not parse html');

  // the list is still rendered, but without any items, when there are no results
  const jobsList = document.querySelector('#hits > ul');
  if (!jobsList) {
    return {
      jobs: [],
      listFound: false,
      elementsCount: 0,
    };
  }

  // Skip the promo tiles mixed in the list, and the paywalled jobs (`blurred`), which
  // have no link and a placeholder instead of the company name.
  const jobElements = (Array.from(jobsList.querySelectorAll('li .job-tile')) as Element[]).filter(
    (el) => !el.classList.contains('blurred'),
  );

  const jobs = jobElements.map((el): ParsedJob | null => {
    const jobTitle = el.querySelector('.job-tile-title a');
    if (!jobTitle) return null;

    const externalUrl = jobTitle.getAttribute('href')?.trim();
    if (!externalUrl) return null;

    const externalId = externalUrl.split('?')[0].split('/').pop();
    if (!externalId) return null;

    const title = jobTitle.querySelector('.job-tile__title-text')?.textContent?.trim();
    if (!title) return null;

    // rendered twice, for mobile and desktop
    const companyName = jobTitle.querySelector('.job-tile__company')?.textContent?.trim();
    if (!companyName) return null;

    // companies without a logo have a span with their initials instead of the img
    const companyLogo = el.querySelector('img.job-tile__logo')?.getAttribute('src')?.trim() || undefined;

    const salary = el.querySelector('.job-tile-salary-text')?.textContent?.trim() || undefined;

    // The priority meta items are the salary (optional) and the location,
    // e.g. "USA, Canada, Bermuda +2 more".
    const metaItems = Array.from(el.querySelectorAll('.job-tile__meta-item--priority')) as Element[];
    const location =
      metaItems
        .find((item) => !item.querySelector('.job-tile-salary'))
        ?.textContent?.replace(/\s+/g, ' ')
        .replace(/\+\d+ more\s*$/i, '')
        .trim() || undefined;

    return {
      siteId,
      externalId,
      externalUrl,
      title,
      companyName,
      companyLogo,
      jobType: 'remote',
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
