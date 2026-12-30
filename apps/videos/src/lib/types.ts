/**
 * Text for the voice. Write `[14](fourteen)` when the subtitle should differ from what is said.
 */
export type SpokenText = string;

type BaseVideo = {
  id: string;
  theme: 'stop-refreshing' | 'late-alerts' | 'bad-filters';
  voice: { name: 'am_michael' | 'am_puck' | 'af_heart'; speed: number };
  /** Post text for each platform. */
  captions: { tiktok: string; instagram: string; linkedin: string };
};

export type SankeyFlow = {
  value: number;
  /** Shown next to the flow. */
  label: string;
  say: SpokenText;
};

/** A chart that splits into flows, one at a time. The text is already on screen, so there are no subtitles. */
export type SankeyVideo = BaseVideo & {
  format: 'sankey';
  title: string;
  titleSay: SpokenText;
  sourceLabel: string;
  sourceSay: SpokenText;
  flows: SankeyFlow[];
  punchline: string;
  punchlineSay: SpokenText;
  footer: string;
};

/** Only the voice and big subtitles. */
export type TalkVideo = BaseVideo & {
  format: 'talk';
  lines: SpokenText[];
};

export type Video = SankeyVideo | TalkVideo;

export type VoiceWord = { text: string; startMs: number; endMs: number };

/** One spoken line, made by scripts/voice.mjs. Word times count from the start of the line. */
export type VoiceLine = { file: string; durationMs: number; words: VoiceWord[] };

export type FormatProps<T extends Video> = { video: T; voice: VoiceLine[] };
