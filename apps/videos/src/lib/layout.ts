export const WIDTH = 1080;
export const HEIGHT = 1920;
export const FPS = 30;

/**
 * Area that TikTok and Instagram don't cover with buttons and captions.
 * Keep all text inside it.
 */
export const SAFE = { left: 70, right: 940, top: 210, bottom: 1540 };

export const FONT = '"Bricolage Grotesque Variable", sans-serif';

export const COLORS = {
  background: '#E3E9DB',
  ink: '#161A13',
  muted: '#56604C',
  sage: '#809966',
  highlight: '#B9DB8C',
};

export const FLOW_COLORS = ['#E4572E', '#D99A00', '#3D6BB3', '#8A4F9E', '#2A8C82', '#161A13'];

export const seconds = (s: number) => Math.round(s * FPS);
