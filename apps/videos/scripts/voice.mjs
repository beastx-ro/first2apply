// pnpm voice <video-id> ...   makes public/voice/<id>: one audio file per line, and the time of every word
// Runs Kokoro on this machine. The first run downloads the model (about 90 MB).
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX-timestamped';
const SAMPLE_RATE = 24000;
const TARGET_VOLUME = 0.21; // average level of the speech, about -14.5 LUFS in the final video
const MS_PER_STEP = 25; // the model measures sounds in steps of 25 ms
const VERSION = 3; // increase after changing how the audio is made, so old files are replaced

/** Words the model gets wrong, or reads as several words. */
const PRONUNCIATION = { resume: 'résumé', resumes: 'résumés', linkedin: 'Linked In' };

/** Load the videos from src/content, which is TypeScript. */
async function loadVideos() {
  const { outputFiles } = await build({
    stdin: {
      contents: `export { videos } from './src/content'; export { getSpokenLines } from './src/lib/voice';`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    format: 'esm',
    write: false,
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`);
}

/** Split a line into the words to show and how to say them. `[14](fourteen)` shows 14 and says fourteen. */
function parseLine(line) {
  return [...line.matchAll(/\[([^\]]+)\]\(([^)]+)\)(\S*)|(\S+)/g)].map(([, shown, spoken, after, plain]) => {
    if (shown) return { text: shown + after, spoken: spoken + after };
    const spokenWord = plain.replace(/[\p{L}]+/gu, (word) => PRONUNCIATION[word.toLowerCase()] ?? word);
    return { text: plain, spoken: spokenWord.replaceAll('’', "'") };
  });
}

/** Find when each word on screen is said, from the timing of each sound. */
function getWordTimes({ words, symbols, durations }) {
  // the sounds come in groups separated by spaces, usually one group per word
  const groups = [];
  let step = durations[0];
  let current = null;
  for (let i = 1; i < symbols.length - 1; i++) {
    if (symbols[i] === ' ') {
      current = null;
    } else {
      if (!current) groups.push((current = { start: step, sounds: 0 }));
      current.end = step + durations[i];
      current.sounds++;
    }
    step += durations[i];
  }

  const tokens = words.flatMap((word, index) => word.spoken.split(' ').map((text) => ({ index, length: text.length })));
  const matches = tokens.length >= groups.length;
  const sizes = matches ? getGroupSizes(tokens, groups) : [tokens.length];
  const spans = matches ? groups : [{ start: groups[0].start, end: groups.at(-1).end }];

  const times = words.map(() => ({ start: Infinity, end: 0 }));
  let next = 0;
  spans.forEach((span, i) => {
    const members = tokens.slice(next, (next += sizes[i]));
    const perLetter = (span.end - span.start) / members.reduce((sum, { length }) => sum + length, 0);
    let start = span.start;
    for (const { index, length } of members) {
      const end = start + length * perLetter;
      times[index] = { start: Math.min(times[index].start, start), end };
      start = end;
    }
  });
  return { times, matches };
}

/**
 * How many words are in each group of sounds. Short words are often said as one ("of the", "is a"),
 * so pick the split where the number of letters is closest to the number of sounds.
 */
function getGroupSizes(tokens, groups) {
  let best = new Map([[0, { cost: 0, sizes: [] }]]);
  groups.forEach((group, i) => {
    const following = new Map();
    const groupsLeft = groups.length - i - 1;
    for (const [used, { cost, sizes }] of best) {
      let letters = 0;
      for (let end = used + 1; end <= tokens.length - groupsLeft; end++) {
        letters += tokens[end - 1].length;
        const total = cost + (letters - group.sounds) ** 2;
        if (total < (following.get(end)?.cost ?? Infinity)) {
          following.set(end, { cost: total, sizes: [...sizes, end - used] });
        }
      }
    }
    best = following;
  });
  return best.get(tokens.length).sizes;
}

/** Where the sound really ends. The model counts the silence after a line as part of the last word. */
function getSoundEnd(audio) {
  const peak = audio.reduce((max, sample) => Math.max(max, Math.abs(sample)), 0);
  const last = audio.findLastIndex((sample) => Math.abs(sample) > peak * 0.02);
  return (last / SAMPLE_RATE) * 1000;
}

/** How much louder the voice should be, so every video has the volume people expect on social media. */
function getGain(clips) {
  let sum = 0;
  let count = 0;
  for (const samples of clips) {
    for (const sample of samples) sum += sample ** 2;
    count += samples.length;
  }
  return TARGET_VOLUME / Math.sqrt(sum / count);
}

/** Round off the loudest peaks, instead of cutting them. */
function limit(sample) {
  const size = Math.abs(sample);
  if (size <= 0.6) return sample;
  return Math.sign(sample) * (0.6 + 0.35 * Math.tanh((size - 0.6) / 0.35));
}

function toWav(samples) {
  const wav = Buffer.alloc(44 + samples.length * 2);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(36 + samples.length * 2, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(SAMPLE_RATE, 24);
  wav.writeUInt32LE(SAMPLE_RATE * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(samples.length * 2, 40);
  samples.forEach((sample, i) => wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, sample)) * 32767), 44 + i * 2));
  return wav;
}

let loaded;
async function loadModel() {
  if (loaded) return loaded;

  // loaded here because it's slow, and it adds crash handlers that hide the real error
  const { env } = await import('@huggingface/transformers');
  const { KokoroTTS } = await import('kokoro-js');
  process.removeAllListeners('uncaughtException');
  process.removeAllListeners('unhandledRejection');

  env.cacheDir = join(homedir(), '.cache/first2apply-videos');
  loaded = KokoroTTS.from_pretrained(MODEL, { dtype: 'q8', device: 'cpu' }).then((tts) => {
    // keep the raw input and output of the model, because kokoro-js only returns the audio
    const model = tts.model;
    const raw = {};
    tts.model = async (inputs) => {
      const output = await model(inputs);
      raw.ids = Array.from(inputs.input_ids.data, Number);
      raw.durations = Array.from(output.durations.data, Number);
      return output;
    };
    const symbols = new Map([...tts.tokenizer.model.tokens_to_ids].map(([symbol, id]) => [id, symbol]));
    return { tts, raw, symbols };
  });
  return loaded;
}

/** Make the voice for the given videos. Skips videos whose text and voice didn't change. */
export async function makeVoices(ids) {
  const { videos, getSpokenLines } = await loadVideos();

  for (const id of ids) {
    const video = videos.find((v) => v.id === id);
    if (!video) throw new Error(`No video called ${id}. There is: ${videos.map((v) => v.id).join(', ')}`);

    const lines = getSpokenLines(video);
    const hash = createHash('sha1')
      .update(JSON.stringify([VERSION, PRONUNCIATION, video.voice, lines]))
      .digest('hex');
    const dir = `public/voice/${id}`;
    const info = `${dir}/voice.json`;
    if (existsSync(info) && JSON.parse(readFileSync(info, 'utf8')).hash === hash) continue;

    const { tts, raw, symbols } = await loadModel();
    const results = [];
    for (const [index, line] of lines.entries()) {
      const words = parseLine(line);
      const { audio } = await tts.generate(words.map((word) => word.spoken).join(' '), {
        voice: video.voice.name,
        speed: video.voice.speed,
      });
      const { times, matches } = getWordTimes({
        words,
        symbols: raw.ids.map((symbolId) => symbols.get(symbolId)),
        durations: raw.durations,
      });
      if (!matches) console.warn(`${id}, line ${index + 1}: word times are estimated ("${line}")`);

      // cut the silence the model adds around the line
      const startMs = Math.max(0, times[0].start * MS_PER_STEP - 40);
      const endMs = Math.min((audio.length / SAMPLE_RATE) * 1000, getSoundEnd(audio) + 40);
      results.push({
        samples: audio.slice((startMs / 1000) * SAMPLE_RATE, (endMs / 1000) * SAMPLE_RATE),
        line: {
          file: `voice/${id}/${index}.wav`,
          durationMs: Math.round(endMs - startMs),
          words: words.map((word, i) => ({
            text: word.text,
            startMs: Math.round(times[i].start * MS_PER_STEP - startMs),
            endMs: Math.round(Math.min(times[i].end * MS_PER_STEP, endMs) - startMs),
          })),
        },
      });
    }

    // same volume for the whole video
    const gain = getGain(results.map(({ samples }) => samples));
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    for (const { samples, line } of results) {
      writeFileSync(`public/${line.file}`, toWav(samples.map((sample) => limit(sample * gain))));
    }
    writeFileSync(info, JSON.stringify({ hash, lines: results.map(({ line }) => line) }, null, 2));
    const total = results.reduce((sum, { line }) => sum + line.durationMs, 0);
    console.log(`${dir}: ${lines.length} lines, ${(total / 1000).toFixed(1)}s of speech`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ids = process.argv.slice(2);
  if (ids.length === 0) {
    console.error('Usage: pnpm voice <video-id> ...');
    process.exit(1);
  }
  await makeVoices(ids);
}
