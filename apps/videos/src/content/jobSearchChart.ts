import { Video } from '../lib/types';

export const jobSearchChart: Video = {
  id: 'job-search-chart',
  format: 'sankey',
  theme: 'bad-filters',
  voice: { name: 'am_michael', speed: 1.15 },
  title: 'My job search, in one chart',
  titleSay: 'My job search, in one chart.',
  sourceLabel: 'jobs found',
  sourceSay: '[412](four hundred and twelve) jobs found.',
  flows: [
    {
      value: 148,
      label: 'the same job, reposted',
      say: '[148](a hundred and forty-eight) were the same job, reposted.',
    },
    {
      value: 96,
      label: '“remote” (Tuesdays and Thursdays in the office)',
      say: '[96](ninety-six) were remote. On Mondays, Wednesdays and Fridays.',
    },
    {
      value: 71,
      label: 'entry level, 5 years of experience',
      say: '[71](seventy-one) were entry level. Five years of experience.',
    },
    {
      value: 54,
      label: 'closed while I was tailoring my resume',
      say: '[54](fifty-four) closed while I was tailoring my resume.',
    },
    {
      value: 42,
      label: 'recruiters who “loved my profile”',
      say: '[42](forty-two) recruiters loved my profile.',
    },
    { value: 1, label: 'interview', say: 'And one interview.' },
  ],
  punchline: 'They hired the CEO’s nephew.',
  punchlineSay: 'They hired the CEO’s nephew.',
  footer: 'Based on a true feeling.',
  captions: {
    tiktok: 'Which one got you this week? #jobsearch #jobhunt #remotejobs #techjobs',
    instagram: 'Which one got you this week?\n\n#jobsearch #jobhunting #remotejobs #techjobs',
    linkedin:
      'My job search, in one chart.\n\nThe numbers are made up. The feeling isn’t.\n\nWhich part would be the biggest in yours?',
  },
};
