import { CSSProperties } from 'react';

import { useCurrentFrame } from 'remotion';

import { VoiceLine, VoiceWord } from '../lib/types';
import { msToFrames } from '../lib/voice';

const MAX_CHARACTERS = 24;

const getLength = (words: VoiceWord[]) => words.map((word) => word.text).join(' ').length;

/**
 * Split a line into short pages that are easy to read at a glance. Punctuation always ends a page,
 * and pages are about the same length, so no word is left alone at the end.
 */
function toPages(words: VoiceWord[]) {
  const phrases: VoiceWord[][] = [[]];
  for (const word of words) {
    phrases[phrases.length - 1].push(word);
    if (/[.,!?…:]["”’)]?$/.test(word.text)) phrases.push([]);
  }

  return phrases
    .filter((phrase) => phrase.length > 0)
    .flatMap((phrase) => {
      const target = getLength(phrase) / Math.ceil(getLength(phrase) / MAX_CHARACTERS);
      const pages: VoiceWord[][] = [[]];
      for (const word of phrase) {
        const page = pages[pages.length - 1];
        const length = getLength(page);
        const nextLength = getLength([...page, word]);
        const isCloser = Math.abs(nextLength - target) <= Math.abs(length - target);
        if (page.length === 0 || (isCloser && nextLength <= MAX_CHARACTERS)) page.push(word);
        else pages.push([word]);
      }
      return pages;
    });
}

/**
 * Subtitles a few words at a time, with the current word highlighted.
 */
export function Subtitles({
  voice,
  starts,
  highlight,
  style,
}: {
  voice: VoiceLine[];
  starts: number[];
  highlight: string;
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  const pages = voice.flatMap((line, index) =>
    toPages(line.words).map((words) => ({
      words: words.map((word) => ({ text: word.text, start: starts[index] + msToFrames(word.startMs) })),
    })),
  );

  // the current page is the last one that started, the first one shows from the beginning
  const page = pages.findLast(({ words }) => frame >= words[0].start - 1) ?? pages[0];
  if (!page) return null;
  const current = page.words.findLastIndex((word) => frame >= word.start - 1);

  return (
    <div style={{ textWrap: 'balance', ...style }}>
      {page.words.map((word, index) => (
        <span key={index}>
          {index > 0 && ' '}
          <span style={{ color: index === current ? highlight : undefined }}>{word.text}</span>
        </span>
      ))}
    </div>
  );
}
