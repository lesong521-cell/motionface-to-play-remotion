import path from 'node:path';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {selectComposition, renderStill} from '@remotion/renderer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const frames = [0, 30, 60, 210, 270, 330, 420, 480, 555, 600];
const output = path.join(root, 'out', 'stills');
await fs.mkdir(output, {recursive: true});

const serveUrl = await bundle({
  entryPoint: path.join(root, 'src', 'index.ts'),
  publicDir: path.join(root, 'public'),
  onProgress: (progress) => {
    if (progress === 100) console.log('Bundle ready.');
  },
});

const chrome = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find(Boolean);

const composition = await selectComposition({
  serveUrl,
  id: 'ToPlayRecreation',
  ...(chrome ? {browserExecutable: chrome} : {}),
});

for (const frame of frames) {
  const target = path.join(output, `frame-${String(frame).padStart(4, '0')}.png`);
  await renderStill({
    composition,
    serveUrl,
    output: target,
    frame,
    imageFormat: 'png',
    ...(chrome ? {browserExecutable: chrome} : {}),
  });
  console.log(`Rendered frame ${frame}`);
}
console.log(`Stills written to ${output}`);
