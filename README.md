# To Play — Remotion Recreation

A 21.13-second motion design recreation built with React, TypeScript, and Remotion. The piece uses a cobalt-blue tunnel, oversized kinetic typography, orbiting service cards, tactile clay-style props, a black wipe, and a final Sandy Design Studio card. The soundtrack is generated from oscillators and noise in `scripts/generate-audio.py`; no reference video or external audio samples are included.

## Requirements

- Node.js 20 or newer
- npm
- Python 3.10+ with NumPy and Pillow (only needed to regenerate the included assets)
- Chrome or Chromium for local rendering (Remotion can also download its own browser)

## Install

```bash
npm ci
```

The lockfile is committed. Generated media is included under `public/`, so installation is enough to render.

## Preview

```bash
npm run dev
```

Remotion Studio opens at `http://localhost:3000` by default. Select the `ToPlayRecreation` composition.

## Render

```bash
npm run render
```

Output: `out/to-play-recreation.mp4` (1280×720, 30 fps, 634 frames, H.264). To use an installed Chrome explicitly:

```bash
npx remotion render src/index.ts ToPlayRecreation out/to-play-recreation.mp4 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

Render selected frames as PNGs:

```bash
npm run render:stills
```

Output: `out/stills/`.

## Verify

```bash
npm run typecheck
npm run verify
```

`verify` checks composition metadata, required assets, and that the Remotion bundle loads.

## Regenerate assets

```bash
python -m pip install numpy pillow
npm run audio
npm run texture
```

Both generators are deterministic. The included `public/audio/score.wav` and `public/textures/grain.png` were generated locally.

## Project structure

```text
src/
  index.ts                  Remotion entry and font imports
  Root.tsx                  Composition registration
  ToPlayRecreation.tsx      Master timeline and overlays
  theme.ts                  Palette, dimensions, and timing constants
  scenes/
    BlueWorld.tsx           Animated cobalt environment
    TypographyScene.tsx     Word-by-word kinetic headline
    ServicesScene.tsx       Orbiting brand service cards
    ClayScene.tsx           Clay-inspired spheres and blocks
    BlackWipe.tsx           Diagonal black transition
    EndCard.tsx             Final brand lockup
scripts/
  generate-audio.py         Original synthesized score
  generate-texture.py       Deterministic clay grain
  render-stills.mjs         Keyframe renderer
  verify.mjs                Metadata, asset, and bundle checks
public/
  audio/score.wav
  textures/grain.png
```

## Timing map

| Time | Scene |
| --- | --- |
| 0.00–4.00 s | Kinetic “creativity is like a game” headline |
| 4.00–6.50 s | “to play” brand and service cards |
| 6.50–9.50 s | First clay-inspired object arrangement |
| 9.50–13.00 s | Sandy Design Studio logo flash |
| 13.00–17.40 s | Second clay-inspired object arrangement |
| 17.00–19.40 s | Black diagonal wipe |
| 19.40–21.13 s | Final Sandy Design Studio end card |

## License

MIT for the original code in this repository. Fonts are provided by their respective Fontsource packages under the SIL Open Font License. Brand names and the recreated visual concept belong to their respective owners.
