import { Fragment } from 'react';

import '@fontsource-variable/bricolage-grotesque';
import { Composition } from 'remotion';

import { videos } from './content';
import { formats } from './formats';
import { ReviewSheet, SHEET_COLUMNS, SHEET_ROWS, SHEET_SCALE } from './lib/ReviewSheet';
import { FPS, HEIGHT, WIDTH } from './lib/layout';

/**
 * Registers every video in src/content, plus a review sheet for each one.
 */
export function Root() {
  return (
    <>
      {videos.map((video) => {
        const { component, getDuration } = formats[video.format];

        return (
          <Fragment key={video.id}>
            <Composition
              id={video.id}
              component={component}
              defaultProps={{ video }}
              durationInFrames={getDuration(video)}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
            />
            <Composition
              id={`${video.id}-sheet`}
              component={ReviewSheet}
              defaultProps={{ video }}
              durationInFrames={getDuration(video)}
              fps={FPS}
              width={WIDTH * SHEET_COLUMNS * SHEET_SCALE}
              height={HEIGHT * SHEET_ROWS * SHEET_SCALE}
            />
          </Fragment>
        );
      })}
    </>
  );
}
