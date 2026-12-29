import { assert, assertEquals } from '@std/assert';

import { TestLogger } from './logger.ts';
import { parseDiceJobs } from './parsers/dice.ts';
import { parseGlassDoorJobs } from './parsers/glassdoor.ts';
import { parseHiringCafeJobs } from './parsers/hiringCafe.ts';
import { parseLinkedInJobs } from './parsers/linkedin.ts';
import { parseRemoteioJobs } from './parsers/remoteio.ts';
import { parseRemotiveJobs } from './parsers/remotive.ts';
import { parseRobertHalfJobs } from './parsers/robertHalf.ts';
import { parseWeWorkRemotelyJobs } from './parsers/weworkremotely.ts';

const linkedinUrl = new URL('./__fixtures__/jobBoards/linkedin.html', import.meta.url);
const diceUrl = new URL('./__fixtures__/jobBoards/dice.html', import.meta.url);
const diceNoResultsUrl = new URL('./__fixtures__/jobBoards/dice-no-results.html', import.meta.url);
const hiringCafeUrl = new URL('./__fixtures__/jobBoards/hiringcafe.html', import.meta.url);
const hiringCafeNoResultsUrl = new URL('./__fixtures__/jobBoards/hiringcafe-no-results.html', import.meta.url);
const glassdoorUrl = new URL('./__fixtures__/jobBoards/glassdoor.html', import.meta.url);
const glassdoorNoResultsUrl = new URL('./__fixtures__/jobBoards/glassdoor-no-results.html', import.meta.url);
const remoteioSearchUrl = new URL('./__fixtures__/jobBoards/remoteio-search.html', import.meta.url);
const remoteioNoResultsUrl = new URL('./__fixtures__/jobBoards/remoteio-no-results.html', import.meta.url);
const remoteioErrorUrl = new URL('./__fixtures__/jobBoards/remoteio-error.html', import.meta.url);
const remotiveUrl = new URL('./__fixtures__/jobBoards/remotive.html', import.meta.url);
const remotiveNoResultsUrl = new URL('./__fixtures__/jobBoards/remotive-no-results.html', import.meta.url);
const robertHalfUrl = new URL('./__fixtures__/jobBoards/roberthalf.html', import.meta.url);
const robertHalfNoResultsUrl = new URL('./__fixtures__/jobBoards/roberthalf-no-results.html', import.meta.url);
const weWorkRemotelyUrl = new URL('./__fixtures__/jobBoards/weworkremotely.html', import.meta.url);
const weWorkRemotelyNoResultsUrl = new URL('./__fixtures__/jobBoards/weworkremotely-no-results.html', import.meta.url);

const logger = new TestLogger();

Deno.test('parseLinkedInJobs parses v1 list markup', async () => {
  const fileContent = await Deno.readTextFile(linkedinUrl);

  const result = parseLinkedInJobs({
    siteId: 99,
    html: fileContent,
    logger,
  });

  logger.info('Parsed LinkedIn jobs result:', result);
  assert(result.listFound, 'Expected LinkedIn list markup to be located');
  assertEquals(result.elementsCount, 25);
  assertEquals(result.jobs.length, 25);

  const [firstJob] = result.jobs;

  assert(firstJob, 'First job should be parsed');
  assertEquals(firstJob.externalId, '4358318235');
  assertEquals(firstJob.externalUrl, 'https://www.linkedin.com/jobs/view/4358318235');
  assertEquals(firstJob.title, 'Senior Technical Recruiter');
  assertEquals(firstJob.companyName, 'Jua');
  assert(firstJob.companyLogo, 'Company logo should be parsed');
  assertEquals(firstJob.location, 'Zurich');

  const lastJob = result.jobs.at(-1);

  assert(lastJob, 'Last job should be parsed');
  assertEquals(lastJob.externalId, '4370949635');
  assertEquals(lastJob.externalUrl, 'https://www.linkedin.com/jobs/view/4370949635');
  assertEquals(lastJob.title, 'Recruitment Consultant');
  assertEquals(lastJob.companyName, 'CJ Recruitment');
  assert(lastJob.companyLogo, 'Company logo should be parsed');
  assertEquals(lastJob.location, 'Zurich, Switzerland');
});

Deno.test('Dice job parsing', async () => {
  const fileContent = await Deno.readTextFile(diceUrl);

  const result = parseDiceJobs({
    siteId: 100,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Dice list markup to be located');
  assertEquals(result.elementsCount, 31);
  assertEquals(result.jobs.length, 31);

  const [firstJob] = result.jobs;

  assert(firstJob, 'First job should be parsed');
  assertEquals(firstJob.siteId, 100);
  assertEquals(firstJob.externalId, '98786fd466ac0d22304559e8afb5f891');
  assertEquals(firstJob.externalUrl, 'https://www.dice.com/job-detail/abf85c41-21c0-418c-9493-908c5db3f115');
  assertEquals(firstJob.title, 'C++ Software Engineer');
  assertEquals(firstJob.companyName, 'FishEye Software');
  assertEquals(firstJob.location, 'Marlborough, Massachusetts');
  assertEquals(firstJob.jobType, 'onsite');
  assertEquals(firstJob.salary, 'USD 80,000.00 - 190,000.00 per year');
  assertEquals(firstJob.tags, ['Today', 'Sponsored', 'Full-time']);
  assert(firstJob.companyLogo, 'Company logo should be parsed');

  // remote and hybrid roles are derived from the location line
  const remoteJob = result.jobs.find((job) => job.externalId === '964a1857dd7ee0e4c1d9985e2c9143e2');
  assert(remoteJob, 'Remote job should be parsed');
  assertEquals(remoteJob.location, 'Remote');
  assertEquals(remoteJob.jobType, 'remote');

  const hybridJob = result.jobs.find((job) => job.externalId === 'c9b4b414b29f0a03dda3f88c5891e9bc');
  assert(hybridJob, 'Hybrid job should be parsed');
  assertEquals(hybridJob.location, 'Hybrid in Los Angeles, California');
  assertEquals(hybridJob.jobType, 'hybrid');

  const lastJob = result.jobs.at(-1);

  assert(lastJob, 'Last job should be parsed');
  assertEquals(lastJob.externalId, '42489a54b97eaf28f376c6a572a7ab4b');
  assertEquals(lastJob.externalUrl, 'https://www.dice.com/job-detail/43a0972d-683e-4a14-bd9d-1633b96c6445');
  assertEquals(lastJob.title, 'Principal Software Engineer');
  assertEquals(lastJob.companyName, 'WinMax Systems Corporation');
  assertEquals(lastJob.location, 'Hybrid in Los Angeles, California');
  assertEquals(lastJob.jobType, 'hybrid');
  assertEquals(lastJob.salary, '75 - 82');
  assertEquals(lastJob.tags, ['6d ago', 'Easy Apply', 'Contract']);
  assert(lastJob.companyLogo, 'Company logo should be parsed');
});

Deno.test('Dice job parsing handles an empty result list', async () => {
  const fileContent = await Deno.readTextFile(diceNoResultsUrl);

  const result = parseDiceJobs({
    siteId: 100,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Dice no results markup to be recognised');
  assertEquals(result.elementsCount, 0);
  assertEquals(result.jobs.length, 0);
});

Deno.test('Remote.io job parsing', async () => {
  const remoteioUrl = new URL('./__fixtures__/jobBoards/remoteio.html', import.meta.url);
  const fileContent = await Deno.readTextFile(remoteioUrl);

  const result = parseRemoteioJobs({
    siteId: 101,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Remote.io list markup to be located');
  assertEquals(result.elementsCount, 50);
  assertEquals(result.jobs.length, 50);

  const [firstJob] = result.jobs;

  assert(firstJob, 'First job should be parsed');
  assertEquals(firstJob.externalId, 'card-job-48c809b2-cb1a-4d45-8d08-3b5d284fd10e');
  assertEquals(
    firstJob.externalUrl,
    'https://remote.io/remote-jobs/customer-service/senior-customer-support-associate-at-laurel-69727',
  );
  assertEquals(firstJob.title, 'Senior Customer Support Associate');
  assertEquals(firstJob.companyName, 'Laurel');
  assertEquals(firstJob.location, 'United States');
  assertEquals(firstJob.jobType, 'remote');
  assertEquals(firstJob.salary, '$85,000 - $95,000 / year');
  assertEquals(firstJob.tags, ['Customer Service', '1d']);
  assert(firstJob.companyLogo, 'Company logo should be parsed');

  const lastJob = result.jobs.at(-1);

  assert(lastJob, 'Last job should be parsed');
  assertEquals(lastJob.externalId, 'card-job-73306a96-a365-4bc6-ae31-b0e80d4a5fa6');
  assertEquals(
    lastJob.externalUrl,
    'https://remote.io/remote-jobs/customer-service/support-engineer-us-east-ic2-at-sourcegraph-69480',
  );
  assertEquals(lastJob.title, 'Support Engineer - US East [IC2]');
  assertEquals(lastJob.companyName, 'Sourcegraph');
  assertEquals(lastJob.location, 'United States');
  assertEquals(lastJob.jobType, 'remote');
  assertEquals(lastJob.salary, '$84,800 / year');
  assertEquals(lastJob.tags, ['Customer Service', '5d']);
  assert(lastJob.companyLogo, 'Company logo should be parsed');
});

Deno.test('Remote.io search page parsing', async () => {
  const fileContent = await Deno.readTextFile(remoteioSearchUrl);

  const result = parseRemoteioJobs({
    siteId: 101,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Remote.io list markup to be located');
  assertEquals(result.elementsCount, 3);
  assertEquals(result.jobs.length, 3);

  const [firstJob, noSalaryJob] = result.jobs;
  assertEquals(firstJob, {
    siteId: 101,
    externalId: 'card-job-a3941c74-557a-4b76-aefc-3fa3eb62d477',
    externalUrl: 'https://remote.io/remote-jobs/marketing/senior-product-marketing-manager-at-trm-labs-4230386',
    title: 'Senior Product Marketing Manager',
    companyName: 'TRM Labs',
    companyLogo: 'https://remote.io/api/storage/logos/trm-labs-1772211736036-webp.webp',
    jobType: 'remote',
    location: 'United States',
    salary: '$175,000 - $208,000 / year',
    tags: ['Marketing', '8h'],
    labels: [],
  });

  assertEquals(noSalaryJob.companyName, 'Torq');
  assertEquals(noSalaryJob.salary, undefined);
});

Deno.test('Remote.io no results page', async () => {
  const fileContent = await Deno.readTextFile(remoteioNoResultsUrl);

  const result = parseRemoteioJobs({
    siteId: 101,
    html: fileContent,
  });

  assert(result.listFound, 'Expected an empty Remote.io result page to count as a valid list');
  assertEquals(result.elementsCount, 0);
  assertEquals(result.jobs.length, 0);
});

Deno.test('Remote.io error page counts as a parse failure', async () => {
  const fileContent = await Deno.readTextFile(remoteioErrorUrl);

  const result = parseRemoteioJobs({
    siteId: 101,
    html: fileContent,
  });

  assertEquals(result.listFound, false);
  assertEquals(result.jobs.length, 0);
});

Deno.test('Hiring Cafe job parsing', async () => {
  const fileContent = await Deno.readTextFile(hiringCafeUrl);

  const result = parseHiringCafeJobs({
    siteId: 102,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Hiring Cafe list markup to be located');
  assertEquals(result.elementsCount, 10);
  assertEquals(result.jobs.length, 10);

  const [firstJob] = result.jobs;

  assert(firstJob, 'First job should be parsed');
  assertEquals(firstJob.siteId, 102);
  assertEquals(firstJob.externalId, 'uqwr7pqvbx1llubw');
  assertEquals(firstJob.externalUrl, 'https://hiring.cafe/job/uqwr7pqvbx1llubw');
  assertEquals(firstJob.title, 'Drive Systems Sales Specialist');
  assertEquals(firstJob.companyName, 'Schneider Electric');
  assertEquals(firstJob.location, 'Milan or Stezzano or Turin');
  assertEquals(firstJob.jobType, 'onsite');
  assertEquals(firstJob.tags, ['Full Time']);
  assert(firstJob.companyLogo, 'Company logo should be parsed');
});

Deno.test('Hiring Cafe no results page', async () => {
  const fileContent = await Deno.readTextFile(hiringCafeNoResultsUrl);

  const result = parseHiringCafeJobs({
    siteId: 102,
    html: fileContent,
  });

  assert(result.listFound, 'Expected an empty Hiring Cafe result page to count as a valid list');
  assertEquals(result.elementsCount, 0);
  assertEquals(result.jobs.length, 0);
});

Deno.test('Glassdoor job parsing', async () => {
  const fileContent = await Deno.readTextFile(glassdoorUrl);

  const result = parseGlassDoorJobs({
    siteId: 103,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Glassdoor list markup to be located');
  assertEquals(result.elementsCount, 30);
  assertEquals(result.jobs.length, 30);

  const [firstJob] = result.jobs;

  assert(firstJob, 'First job should be parsed');
  assertEquals(firstJob.siteId, 103);
  assertEquals(firstJob.externalId, '1010276946236');
  assertEquals(
    firstJob.externalUrl,
    'https://www.glassdoor.com/job-listing/developer-world-wide-technology-JV_KO0,9_KE10,31.htm?jl=1010276946236',
  );
  assertEquals(firstJob.title, 'Developer');
  assertEquals(firstJob.companyName, 'World Wide Technology');
  assertEquals(firstJob.location, 'Remote');
  assertEquals(firstJob.salary, '$82K - $123K');
  assert(firstJob.companyLogo, 'Company logo should be parsed');

  // employers without a logo and without a salary are still parsed
  const noLogoJob = result.jobs.find((job) => job.externalId === '1010116036144');
  assert(noLogoJob, 'Job without a company logo should be parsed');
  assertEquals(noLogoJob.title, 'Senior Back-End Developer - PHP');
  assertEquals(noLogoJob.companyName, 'AppMySite');
  assertEquals(noLogoJob.companyLogo, undefined);
  assertEquals(noLogoJob.salary, undefined);

  // glassdoor estimated and hourly salaries
  const estimatedSalaryJob = result.jobs.find((job) => job.externalId === '1009871062528');
  assert(estimatedSalaryJob, 'Job with an estimated salary should be parsed');
  assertEquals(estimatedSalaryJob.salary, '$111K - $173K');

  const hourlySalaryJob = result.jobs.find((job) => job.externalId === '1010315067790');
  assert(hourlySalaryJob, 'Job with an hourly salary should be parsed');
  assertEquals(hourlySalaryJob.salary, '$45.00 - $65.00 Per Hour');

  const lastJob = result.jobs.at(-1);

  assert(lastJob, 'Last job should be parsed');
  assertEquals(lastJob.externalId, '1010264373641');
  assertEquals(lastJob.title, 'Senior Full Stack Developer');
  assertEquals(lastJob.companyName, 'Foundation Finance');
  assertEquals(lastJob.location, 'Rothschild, WI');
  assertEquals(lastJob.salary, '$100K - $125K');
  assert(lastJob.companyLogo, 'Company logo should be parsed');
});

Deno.test('Glassdoor job parsing ignores similar jobs when there are no results', async () => {
  const fileContent = await Deno.readTextFile(glassdoorNoResultsUrl);

  const result = parseGlassDoorJobs({
    siteId: 103,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Glassdoor no results markup to be recognised');
  assertEquals(result.elementsCount, 0);
  assertEquals(result.jobs.length, 0);
});

Deno.test('Robert Half job parsing', async () => {
  const fileContent = await Deno.readTextFile(robertHalfUrl);

  const result = parseRobertHalfJobs({
    siteId: 14,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Robert Half list markup to be located');
  assertEquals(result.elementsCount, 18);
  assertEquals(result.jobs.length, 18);

  const [firstJob, secondJob] = result.jobs;

  assert(firstJob, 'First job should be parsed');
  assertEquals(firstJob.siteId, 14);
  assertEquals(firstJob.externalId, '00900-0013545843-usen');
  assertEquals(
    firstJob.externalUrl,
    'https://www.roberthalf.com/us/en/job/atlanta-ga/project-manager/00900-0013545843-usen',
  );
  assertEquals(firstJob.title, 'Project Manager');
  assertEquals(firstJob.companyName, 'N/A');
  assertEquals(firstJob.location, 'Atlanta, GA');
  assertEquals(firstJob.jobType, 'onsite');
  assertEquals(firstJob.salary, undefined, 'Zero salary ranges should be ignored');
  assertEquals(firstJob.tags, ['Temporary / Contract']);
  assert(firstJob.description?.startsWith('We are looking for a Project Manager'));
  assert(!firstJob.description?.includes('<br>'), 'Description should be converted to markdown');

  assert(secondJob, 'Second job should be parsed');
  assertEquals(secondJob.salary, 'USD 28.5 - 33 Hourly');

  const yearlyJob = result.jobs.find((job) => job.externalId === '04080-0013539775-usen');
  assertEquals(yearlyJob?.salary, 'USD 70k - 80k Yearly');
  assertEquals(yearlyJob?.tags, ['Permanent / Full Time']);

  const remoteJob = result.jobs.find((job) => job.externalId === '04010-0013552292-usen');
  assertEquals(remoteJob?.jobType, 'remote');
});

Deno.test('Robert Half no results page', async () => {
  const fileContent = await Deno.readTextFile(robertHalfNoResultsUrl);

  const result = parseRobertHalfJobs({
    siteId: 14,
    html: fileContent,
  });

  assert(result.listFound, 'Expected an empty Robert Half result page to count as a valid list');
  assertEquals(result.elementsCount, 0);
  assertEquals(result.jobs.length, 0);
});

Deno.test('We Work Remotely job parsing', async () => {
  const fileContent = await Deno.readTextFile(weWorkRemotelyUrl);

  const result = parseWeWorkRemotelyJobs({
    siteId: 5,
    html: fileContent,
  });

  assert(result.listFound, 'Expected We Work Remotely list markup to be located');
  // 4 job cards (2 with the same url) and no sponsored ad
  assertEquals(result.elementsCount, 4);
  assertEquals(result.jobs.length, 3);
  assert(
    result.jobs.every((job) => job.externalUrl.startsWith('https://weworkremotely.com/remote-jobs/')),
    'Sponsored ads should not be parsed as jobs',
  );

  const [firstJob] = result.jobs;
  assertEquals(firstJob.siteId, 5);
  assertEquals(firstJob.externalId, 'aecom-ict-designer-remote-us');
  assertEquals(firstJob.externalUrl, 'https://weworkremotely.com/remote-jobs/aecom-ict-designer-remote-us');
  assertEquals(firstJob.title, 'ICT Designer, Remote (US)');
  assertEquals(firstJob.companyName, 'AECOM');
  assertEquals(firstJob.jobType, 'remote');
  assertEquals(firstJob.location, 'HQ: Arlington, VA, United States');
  assertEquals(firstJob.tags, ['Full-Time', '$75,000 - $99,999 USD', 'USA Only']);
  assertEquals(
    firstJob.companyLogo,
    'https://we-work-remotely.imgix.net/logos/0171/7476/logo.gif?ixlib=rails-4.0.0&w=50&h=50&dpr=2&fit=fill&auto=compress',
  );
});

Deno.test('We Work Remotely no results page', async () => {
  const fileContent = await Deno.readTextFile(weWorkRemotelyNoResultsUrl);

  const result = parseWeWorkRemotelyJobs({
    siteId: 5,
    html: fileContent,
  });

  assert(result.listFound, 'Expected an empty We Work Remotely result page to count as a valid list');
  assertEquals(result.elementsCount, 0);
  assertEquals(result.jobs.length, 0);
});

Deno.test('Remotive job parsing', async () => {
  const fileContent = await Deno.readTextFile(remotiveUrl);

  const result = parseRemotiveJobs({
    siteId: 11,
    html: fileContent,
  });

  assert(result.listFound, 'Expected Remotive list markup to be located');
  // 4 jobs, without the promo tile and the paywalled job
  assertEquals(result.elementsCount, 4);
  assertEquals(result.jobs.length, 4);

  const [firstJob, noLogoJob, noSalaryJob, manyLocationsJob] = result.jobs;
  assertEquals(firstJob, {
    siteId: 11,
    externalId: 'tech-lead-full-stack-rails-engineer-2069746',
    externalUrl: 'https://remotive.com/remote-jobs/software-development/tech-lead-full-stack-rails-engineer-2069746',
    title: 'Tech Lead Full-Stack Rails Engineer',
    companyName: 'Mitre Media',
    companyLogo: 'https://remotive.com/job_board/job/logo/2467717',
    jobType: 'remote',
    location: 'USA, Canada, USA timezones',
    salary: '$170k - $200k',
    labels: [],
    tags: [],
  });

  assertEquals(noLogoJob.companyName, 'Fluence International, Inc.');
  assertEquals(noLogoJob.companyLogo, undefined);

  assertEquals(noSalaryJob.salary, undefined);
  assertEquals(noSalaryJob.location, 'Philippines');

  assertEquals(manyLocationsJob.location, 'USA, Canada, Bermuda');
});

Deno.test('Remotive no results page', async () => {
  const fileContent = await Deno.readTextFile(remotiveNoResultsUrl);

  const result = parseRemotiveJobs({
    siteId: 11,
    html: fileContent,
  });

  assert(result.listFound, 'Expected an empty Remotive result page to count as a valid list');
  assertEquals(result.elementsCount, 0);
  assertEquals(result.jobs.length, 0);
});
