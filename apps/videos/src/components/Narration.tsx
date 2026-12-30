import { Html5Audio, Sequence, staticFile } from 'remotion';

import { VoiceLine } from '../lib/types';
import { msToFrames } from '../lib/voice';

/**
 * Plays every spoken line at its start frame.
 */
export function Narration({ voice, starts }: { voice: VoiceLine[]; starts: number[] }) {
  return voice.map((line, index) => (
    <Sequence key={line.file} from={starts[index]} durationInFrames={msToFrames(line.durationMs) + 2}>
      <Html5Audio src={staticFile(line.file)} />
    </Sequence>
  ));
}
