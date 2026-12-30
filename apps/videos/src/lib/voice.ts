import { FPS } from './layout';
import { SpokenText, Video, VoiceLine } from './types';

/**
 * Everything the voice says in a video, in order.
 */
export function getSpokenLines(video: Video): SpokenText[] {
  switch (video.format) {
    case 'sankey':
      return [video.titleSay, video.sourceSay, ...video.flows.map((flow) => flow.say), video.punchlineSay];
    case 'talk':
      return video.lines;
  }
}

export const msToFrames = (ms: number) => Math.round((ms / 1000) * FPS);

/**
 * Frame where each line starts. `pauses` are the gaps before each line, in milliseconds.
 */
export function getLineStarts(voice: VoiceLine[], getPause: (index: number) => number) {
  let ms = 0;
  return voice.map((line, index) => {
    ms += getPause(index);
    const start = msToFrames(ms);
    ms += line.durationMs;
    return start;
  });
}
