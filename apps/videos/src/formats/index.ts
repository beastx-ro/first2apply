import { ComponentType } from 'react';

import { FormatProps, Video } from '../lib/types';
import { Sankey, getSankeyDuration } from './Sankey';
import { Talk, getTalkDuration } from './Talk';

type Format<T extends Video> = {
  component: ComponentType<FormatProps<T>>;
  /** Length of the video, in frames. */
  getDuration: (props: FormatProps<T>) => number;
};

const formats: { [F in Video['format']]: Format<Extract<Video, { format: F }>> } = {
  sankey: { component: Sankey, getDuration: getSankeyDuration },
  talk: { component: Talk, getDuration: getTalkDuration },
};

/**
 * How to draw a video. Add new formats to the list above.
 */
export const getFormat = (video: Video) => formats[video.format] as unknown as Format<Video>;
