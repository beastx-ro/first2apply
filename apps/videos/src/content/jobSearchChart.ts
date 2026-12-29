import { Video } from '../lib/types';

export const jobSearchChart: Video = {
  id: 'job-search-chart',
  format: 'sankey',
  theme: 'bad-filters',
  title: 'My job search, in one chart',
  sourceLabel: 'jobs found',
  flows: [
    { value: 148, label: 'the same job, reposted', hold: 1.9 },
    { value: 96, label: '“remote” (Tuesdays and Thursdays in the office)', hold: 2.6 },
    { value: 71, label: 'entry level, 5 years of experience', hold: 2.1 },
    { value: 54, label: 'closed while I was tailoring my resume', hold: 2.2 },
    { value: 42, label: 'recruiters who “loved my profile”', hold: 2.1 },
    { value: 1, label: 'interview', hold: 1.6 },
  ],
  punchline: 'They hired the CEO’s nephew.',
  footer: 'Based on a true feeling.',
  captions: {
    tiktok: 'Which one got you this week? #jobsearch #jobhunt #remotejobs #techjobs',
    instagram: 'Which one got you this week?\n\n#jobsearch #jobhunting #remotejobs #techjobs',
    linkedin:
      'My job search, in one chart.\n\nThe numbers are made up. The feeling isn’t.\n\nWhich part would be the biggest in yours?',
  },
};
