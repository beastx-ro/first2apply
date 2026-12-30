import { AbsoluteFill, Freeze } from 'remotion';

import { getFormat } from '../formats';
import { HEIGHT, SAFE, WIDTH } from './layout';
import { FormatProps, Video } from './types';

export const SHEET_COLUMNS = 4;
export const SHEET_ROWS = 2;
export const SHEET_SCALE = 1 / 3;

const COVERED = 'rgba(255, 0, 80, 0.14)';

/**
 * Eight frames of a video on one image. The tinted areas are roughly what TikTok and Instagram
 * cover with their own buttons and captions, so no text should be there.
 */
export function ReviewSheet({ video, voice }: FormatProps<Video>) {
  const { component: Component, getDuration } = getFormat(video);
  const duration = getDuration({ video, voice });
  const count = SHEET_COLUMNS * SHEET_ROWS;

  return (
    <AbsoluteFill style={{ backgroundColor: '#fff' }}>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            left: (index % SHEET_COLUMNS) * WIDTH * SHEET_SCALE,
            top: Math.floor(index / SHEET_COLUMNS) * HEIGHT * SHEET_SCALE,
            width: WIDTH,
            height: HEIGHT,
            transform: `scale(${SHEET_SCALE})`,
            transformOrigin: 'top left',
            outline: '3px solid #fff',
          }}
        >
          <Freeze frame={Math.round((index / (count - 1)) * (duration - 1))}>
            <Component video={video} voice={voice} />
          </Freeze>
          <div style={{ position: 'absolute', inset: `0 0 ${HEIGHT - SAFE.top}px 0`, background: COVERED }} />
          <div style={{ position: 'absolute', inset: `${SAFE.bottom}px 0 0 0`, background: COVERED }} />
          <div
            style={{
              position: 'absolute',
              inset: `${SAFE.top}px 0 ${HEIGHT - SAFE.bottom}px ${SAFE.right}px`,
              background: COVERED,
            }}
          />
        </div>
      ))}
    </AbsoluteFill>
  );
}
