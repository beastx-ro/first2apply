import { AbsoluteFill } from 'remotion';

import { Narration } from '../components/Narration';
import { Subtitles } from '../components/Subtitles';
import { COLORS, FONT, SAFE, seconds } from '../lib/layout';
import { FormatProps, TalkVideo, VoiceLine } from '../lib/types';
import { getLineStarts, msToFrames } from '../lib/voice';

const getStarts = (voice: VoiceLine[]) => getLineStarts(voice, (index) => (index === 0 ? 100 : 380));

export function getTalkDuration({ voice }: FormatProps<TalkVideo>) {
  const last = voice.length - 1;
  return getStarts(voice)[last] + msToFrames(voice[last].durationMs) + seconds(0.8);
}

/**
 * Just the voice, with big subtitles in the middle of the screen.
 */
export function Talk({ voice }: FormatProps<TalkVideo>) {
  const starts = getStarts(voice);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.ink, color: COLORS.background, fontFamily: FONT }}>
      <Subtitles
        voice={voice}
        starts={starts}
        highlight={COLORS.highlight}
        style={{
          position: 'absolute',
          left: SAFE.left,
          width: SAFE.right - SAFE.left,
          top: (SAFE.top + SAFE.bottom) / 2,
          transform: 'translateY(-50%)',
          fontSize: 132,
          fontWeight: 800,
          lineHeight: 1.02,
          letterSpacing: '-0.03em',
        }}
      />
      <Narration voice={voice} starts={starts} />
    </AbsoluteFill>
  );
}
