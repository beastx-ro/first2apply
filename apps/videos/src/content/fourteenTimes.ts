import { Video } from '../lib/types';

export const fourteenTimes: Video = {
  id: 'fourteen-times',
  format: 'talk',
  theme: 'stop-refreshing',
  voice: { name: 'am_michael', speed: 1.1 },
  lines: [
    'You’ve opened LinkedIn [14](fourteen) times today.',
    'Still nothing new.',
    'Checking job boards is a job for a computer.',
    'Go for a walk.',
  ],
  captions: {
    tiktok: 'How many times today? Be honest. #jobsearch #jobhunt #unemployed #techjobs',
    instagram: 'How many times today? Be honest.\n\n#jobsearch #jobhunting #techjobs',
    linkedin: 'How many times have you checked for new jobs today? Be honest.',
  },
};
