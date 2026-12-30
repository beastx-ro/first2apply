// Both commands make the voice first, if the text changed.
// pnpm preview <video-id> ...   makes out/<id>-sheet.png, a quick look at the layout
// pnpm render <video-id> ...    also renders out/<id>.mp4 and checks the file
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

import { makeVoices } from './voice.mjs';

const previewOnly = process.argv.includes('--preview');
const ids = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
if (ids.length === 0) {
  console.error('Usage: pnpm preview <video-id> ... or pnpm render <video-id> ...');
  process.exit(1);
}

const MAX_BYTES = 100 * 1024 * 1024; // Buffer's limit for uploads from this machine

/** Reuse Playwright's browser when it's installed, otherwise Remotion downloads its own. */
function findBrowser() {
  const cache = join(homedir(), '.cache/ms-playwright');
  if (!existsSync(cache)) return [];
  for (const dir of readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell'))) {
    for (const build of readdirSync(join(cache, dir))) {
      const path = join(cache, dir, build, 'chrome-headless-shell');
      if (existsSync(path)) return [`--browser-executable=${path}`];
    }
  }
  return [];
}

/** Run a Remotion command quietly, and show its output only when it fails. */
function remotion(...args) {
  return new Promise((resolve, reject) => {
    const child = spawn('npx', ['remotion', ...args], { env: { ...process.env, npm_config_loglevel: 'error' } });
    let stdout = '';
    let all = '';
    child.stdout.on('data', (data) => ((stdout += data), (all += data)));
    child.stderr.on('data', (data) => (all += data));
    child.on('error', reject);
    child.on('close', (code) =>
      code === 0 ? resolve(stdout) : reject(new Error(`remotion ${args.join(' ')} failed:\n${all.slice(-4000)}`)),
    );
  });
}

async function check(file) {
  const output = await remotion('ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', file);
  const probe = JSON.parse(output.slice(output.indexOf('{\n')));
  const video = probe.streams.find((s) => s.codec_type === 'video');
  const duration = Number(probe.format.duration);
  const { size } = statSync(file);

  const problems = [];
  if (video?.width !== 1080 || video?.height !== 1920) problems.push(`size is ${video?.width}x${video?.height}`);
  if (video?.codec_name !== 'h264') problems.push(`codec is ${video?.codec_name}`);
  if (!probe.streams.some((s) => s.codec_type === 'audio')) problems.push('no audio track');
  if (!(duration >= 3 && duration <= 60)) problems.push(`duration is ${duration}s`);
  if (size > MAX_BYTES) problems.push('file is over 100 MB');
  if (problems.length > 0) throw new Error(`${file}: ${problems.join(', ')}`);

  console.log(`${file}: ${duration.toFixed(1)}s, ${size} bytes`);
}

const browser = findBrowser();
mkdirSync('out', { recursive: true });
await makeVoices(ids);
await remotion('bundle', '--out-dir=out/bundle');

await Promise.all(
  ids.map(async (id) => {
    await remotion('still', 'out/bundle', `${id}-sheet`, `out/${id}-sheet.png`, ...browser);
    console.log(`out/${id}-sheet.png`);
  }),
);

// one at a time, because each render already uses several browser tabs
if (!previewOnly) {
  for (const id of ids) {
    await remotion('render', 'out/bundle', id, `out/${id}.mp4`, '--concurrency=60%', ...browser);
    await check(`out/${id}.mp4`);
  }
}
