import { Fragment } from 'react';

import '@fontsource-variable/bricolage-grotesque';
import { CalculateMetadataFunction, Composition, staticFile } from 'remotion';

import { videos } from './content';
import { getFormat } from './formats';
import { ReviewSheet, SHEET_COLUMNS, SHEET_ROWS, SHEET_SCALE } from './lib/ReviewSheet';
import { FPS, HEIGHT, WIDTH } from './lib/layout';
import { FormatProps, Video } from './lib/types';

/**
 * Load the voice made by `pnpm voice`, and use its timing for the length of the video.
 */
const loadVoice: CalculateMetadataFunction<FormatProps<Video>> = async ({ props }) => {
  const { video } = props;
  const response = await fetch(staticFile(`voice/${video.id}/voice.json`));
  if (!response.ok) throw new Error(`No voice for ${video.id} yet. Run: pnpm voice ${video.id}`);
  const { lines: voice } = await response.json();

  return { props: { video, voice }, durationInFrames: getFormat(video).getDuration({ video, voice }) };
};

/**
 * Registers every video in src/content, plus a review sheet for each one.
 */
export function Root() {
  return (
    <>
      {videos.map((video) => (
        <Fragment key={video.id}>
          <Composition
            id={video.id}
            component={getFormat(video).component}
            defaultProps={{ video, voice: [] }}
            calculateMetadata={loadVoice}
            fps={FPS}
            width={WIDTH}
            height={HEIGHT}
          />
          <Composition
            id={`${video.id}-sheet`}
            component={ReviewSheet}
            defaultProps={{ video, voice: [] }}
            calculateMetadata={loadVoice}
            fps={FPS}
            width={WIDTH * SHEET_COLUMNS * SHEET_SCALE}
            height={HEIGHT * SHEET_ROWS * SHEET_SCALE}
          />
        </Fragment>
      ))}
    </>
  );
}
