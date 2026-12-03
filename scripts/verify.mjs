import path from 'node:path';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {selectComposition} from '@remotion/renderer';
import {bundle} from '@remotion/bundler';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const compositionJson = JSON.parse(await fs.readFile(path.join(root, 'composition.json'), 'utf8'));
if (compositionJson.durationInFrames !== 634 || compositionJson.fps !== 30) {
  throw new Error('Composition duration/fps does not match the reference timing.');
}
if (compositionJson.width !== 1280 || compositionJson.height !== 720) {
  throw new Error('Unexpected composition dimensions.');
}
for (const required of [
  'public/audio/score.wav',
  'public/textures/grain.png',
  'package-lock.json',
  'src/index.ts',
  'README.md',
]) {
  await fs.access(path.join(root, required));
}
const chrome = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find(Boolean);
const serveUrl = await bundle({
  entryPoint: path.join(root, 'src', 'index.ts'),
  publicDir: path.join(root, 'public'),
});
const selected = await selectComposition({
  serveUrl,
  id: 'ToPlayRecreation',
  ...(chrome ? {browserExecutable: chrome} : {}),
});
if (selected.durationInFrames !== 634 || selected.fps !== 30) {
  throw new Error('Bundled composition metadata mismatch.');
}
console.log('Verification passed: 21.133s, 30fps, 1280x720, required assets present, Remotion bundle loads.');
