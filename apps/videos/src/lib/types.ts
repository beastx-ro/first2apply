export type SankeyFlow = {
  value: number;
  label: string;
  /** How long to stay on this line before the next one, in seconds. */
  hold: number;
};

export type SankeyVideo = {
  id: string;
  format: 'sankey';
  theme: 'stop-refreshing' | 'late-alerts' | 'bad-filters';
  title: string;
  sourceLabel: string;
  flows: SankeyFlow[];
  punchline: string;
  footer: string;
  /** Post text for each platform. */
  captions: { tiktok: string; instagram: string; linkedin: string };
};

export type Video = SankeyVideo;
