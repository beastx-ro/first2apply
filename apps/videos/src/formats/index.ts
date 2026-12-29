import { ComponentType } from 'react';

import { Video } from '../lib/types';
import { Sankey, getSankeyDuration } from './Sankey';

type Format<T extends Video> = {
  component: ComponentType<{ video: T }>;
  /** Length of the video, in frames. */
  getDuration: (video: T) => number;
};

/**
 * How to draw each format. Add new formats here.
 */
export const formats: { [F in Video['format']]: Format<Extract<Video, { format: F }>> } = {
  sankey: { component: Sankey, getDuration: getSankeyDuration },
};
