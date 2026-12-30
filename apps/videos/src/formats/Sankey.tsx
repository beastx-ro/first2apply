import { useId } from 'react';

import { AbsoluteFill, Easing, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';

import { Narration } from '../components/Narration';
import { COLORS, FLOW_COLORS, FONT, HEIGHT, SAFE, WIDTH, seconds } from '../lib/layout';
import { FormatProps, SankeyVideo, VoiceLine } from '../lib/types';
import { getLineStarts, msToFrames } from '../lib/voice';

const CHART_TOP = 500;
const CHART_BOTTOM = 1300;
const SOURCE = { x: SAFE.left, width: 34 };
const NODE = { x: 360, width: 24 };
const LABEL_X = 408;
const VALUE_WIDTH = 112;
const GAP = 34;
const MIN_NODE_HEIGHT = 8;

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Spoken lines before the first flow: the title and the total. */
const LINES_BEFORE_FLOWS = 2;

/**
 * The voice sets the pace: every part of the chart appears when its line starts.
 */
function getTimeline(video: SankeyVideo, voice: VoiceLine[]) {
  const punchlineIndex = LINES_BEFORE_FLOWS + video.flows.length;
  const starts = getLineStarts(voice, (index) => {
    if (index === 0) return 100;
    return index === punchlineIndex ? 700 : 300;
  });
  const punchlineEnd = starts[punchlineIndex] + msToFrames(voice[punchlineIndex].durationMs);

  return {
    starts,
    sourceStart: starts[1],
    flowStarts: starts.slice(LINES_BEFORE_FLOWS, punchlineIndex),
    punchlineStart: starts[punchlineIndex],
    punchlineEnd,
    end: punchlineEnd + seconds(2),
  };
}

export const getSankeyDuration = ({ video, voice }: FormatProps<SankeyVideo>) => getTimeline(video, voice).end;

/**
 * Work out where every flow starts and ends. Heights are proportional to the values,
 * except tiny flows, which get a minimum so they stay visible.
 */
function layoutFlows(video: SankeyVideo) {
  const total = video.flows.reduce((sum, flow) => sum + flow.value, 0);
  const available = CHART_BOTTOM - CHART_TOP - GAP * (video.flows.length - 1) - MIN_NODE_HEIGHT;
  const scale = available / total;
  const sourceHeight = total * scale;
  const sourceTop = CHART_TOP + (CHART_BOTTOM - CHART_TOP - sourceHeight) / 2;

  let sourceY = sourceTop;
  let nodeY = CHART_TOP;
  const flows = video.flows.map((flow, index) => {
    const thickness = flow.value * scale;
    const height = Math.max(thickness, MIN_NODE_HEIGHT);
    const position = { ...flow, index, sourceY, thickness, nodeY, height };
    sourceY += thickness;
    nodeY += height + GAP;
    return position;
  });

  return { total, sourceTop, sourceHeight, flows };
}

/**
 * Animated Sankey diagram: one source splits into flows, one at a time, then a punchline.
 */
export function Sankey({ video, voice }: FormatProps<SankeyVideo>) {
  const frame = useCurrentFrame();
  const clipId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const { total, sourceTop, sourceHeight, flows } = layoutFlows(video);
  const { starts, sourceStart, flowStarts, punchlineStart, punchlineEnd } = getTimeline(video, voice);
  const footerStart = punchlineEnd + 6;
  const current = flowStarts.findLastIndex((start) => frame >= start);

  const intro = interpolate(frame, [sourceStart - seconds(1.4), sourceStart + seconds(0.7)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const dimmed = interpolate(frame, [punchlineStart - 6, punchlineStart + 6], [1, 0.18], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background, color: COLORS.ink, fontFamily: FONT }}>
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: SAFE.top,
          width: SAFE.right - SAFE.left,
          fontSize: 84,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: '-0.025em',
          textWrap: 'balance',
        }}
      >
        {video.title}
      </div>

      <svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>
        {flows.map((flow) => {
          const start = flowStarts[flow.index];
          const progress = interpolate(frame, [start, start + 16], [0, 1], {
            ...clamp,
            easing: Easing.inOut(Easing.cubic),
          });
          const isLast = flow.index === flows.length - 1;
          const fromX = SOURCE.x + SOURCE.width;
          const midX = (fromX + NODE.x) / 2;
          const color = FLOW_COLORS[flow.index % FLOW_COLORS.length];
          const thickness = Math.max(flow.thickness, 3);

          return (
            <g key={flow.index} opacity={isLast ? 1 : dimmed}>
              <clipPath id={`${clipId}-${flow.index}`}>
                <rect x={fromX} y={0} width={(NODE.x + NODE.width - fromX) * progress} height={HEIGHT} />
              </clipPath>
              <g clipPath={`url(#${clipId}-${flow.index})`}>
                <path
                  d={[
                    `M ${fromX} ${flow.sourceY}`,
                    `C ${midX} ${flow.sourceY}, ${midX} ${flow.nodeY}, ${NODE.x} ${flow.nodeY}`,
                    `L ${NODE.x} ${flow.nodeY + flow.height}`,
                    `C ${midX} ${flow.nodeY + flow.height}, ${midX} ${flow.sourceY + thickness}, ${fromX} ${flow.sourceY + thickness}`,
                    'Z',
                  ].join(' ')}
                  fill={color}
                  opacity={isLast ? 0.9 : flow.index === current ? 0.7 : 0.4}
                />
                <rect x={NODE.x} y={flow.nodeY} width={NODE.width} height={flow.height} fill={color} />
              </g>
            </g>
          );
        })}
        <rect
          x={SOURCE.x}
          y={sourceTop}
          width={SOURCE.width}
          height={sourceHeight * intro}
          fill={COLORS.sage}
          opacity={dimmed}
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: SOURCE.x,
          top: CHART_TOP - 88,
          opacity: dimmed,
          display: 'flex',
          alignItems: 'baseline',
          gap: 14,
          lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span style={{ fontSize: 62, fontWeight: 800, letterSpacing: '-0.03em' }}>{Math.round(total * intro)}</span>
        <span style={{ fontSize: 38, fontWeight: 600 }}>{video.sourceLabel}</span>
      </div>

      {flows.map((flow) => {
        const start = flowStarts[flow.index] + 5;
        const isLast = flow.index === flows.length - 1;
        const next = flowStarts[flow.index + 1] ?? punchlineStart;
        const emphasis = interpolate(frame, [next, next + 8], [1, 0.45], clamp);
        const visible = interpolate(frame, [start, start + 7], [0, 1], clamp);

        return (
          <div
            key={flow.index}
            style={{
              position: 'absolute',
              left: LABEL_X,
              top: flow.nodeY + flow.height / 2,
              width: SAFE.right - LABEL_X,
              transform: `translate(${(1 - visible) * -18}px, -50%)`,
              opacity: visible * (isLast ? 1 : dimmed * emphasis),
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                width: VALUE_WIDTH,
                flexShrink: 0,
                fontSize: 62,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: '-0.03em',
              }}
            >
              {flow.value}
            </span>
            <span style={{ fontSize: 38, fontWeight: 600, lineHeight: 1.08 }}>{flow.label}</span>
          </div>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: CHART_BOTTOM + 40,
          width: SAFE.right - SAFE.left,
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: '-0.025em',
          textWrap: 'balance',
          opacity: interpolate(frame, [punchlineStart, punchlineStart + 4], [0, 1], clamp),
          transform: `scale(${interpolate(frame, [punchlineStart, punchlineStart + 7], [1.12, 1], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          })})`,
          transformOrigin: 'left center',
        }}
      >
        {video.punchline}
      </div>
      <div
        style={{
          position: 'absolute',
          left: SAFE.left,
          top: SAFE.bottom - 40,
          fontSize: 34,
          fontWeight: 600,
          color: COLORS.muted,
          opacity: interpolate(frame, [footerStart, footerStart + 8], [0, 1], clamp),
        }}
      >
        {video.footer}
      </div>

      {flows.map((flow) => (
        <Sequence key={flow.index} from={flowStarts[flow.index]} durationInFrames={seconds(0.5)}>
          <Html5Audio volume={0.3} src={staticFile(`sfx/pop-${Math.min(flow.index, 5)}.wav`)} />
        </Sequence>
      ))}
      <Sequence from={punchlineEnd} durationInFrames={seconds(1.4)}>
        <Html5Audio volume={0.7} src={staticFile('sfx/womp.wav')} />
      </Sequence>
      <Narration voice={voice} starts={starts} />
    </AbsoluteFill>
  );
}
