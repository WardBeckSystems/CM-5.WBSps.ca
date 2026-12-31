# CM-5.WBSps.ca

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **CM-5 Spectrum** | THE SPECTRUM AND ITS HELD PEAK | [#scanalyzers-2](https://xtm.wbsps.ca/#scanalyzers-2) | new module | [web/engine.ts](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca/blob/main/web/engine.ts) |
<!-- /made:top -->

**CM-5 SPECTRUM**, a Code Module (software only) of the Ward-Beck XTM's SCANALYZERS bucket, 4 units wide: the loudest note and its frequency: the spectrum now (120 log bands, 30 Hz … 16 kHz, −96 … 0 dBFS), its peak held over 3 s red, the loudest frequency marked, an A on every octave (the Scanalyzer Examiner's spectrum, live).

It listens to what the XTM meters: the sound card, a browser tab or a flow from the Ward-Beck Audio Tap. It changes no sound.
It works only while it is on the screen.

To reuse it: the drawing is a plain function over a list of analysed windows. The analysis (`ScanEngine`) is in
[Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) (`web/engine.ts`), so take that repo with its modules.

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

### CM-5 Spectrum

#### What it is for

The CM-5 shows the level of each band of the sound now. Use it to find a hum, a whistle or a missing part of the range.

#### How it works

The page analyses the metered sound each 0.1 s in 120 bands from 30 Hz to 16 kHz. The scale is 0 to −96 dBFS with a line at each 12 dB. The red curve keeps the peak of each band for the last 3 s. The CM-6 beside it shows the same bands over time.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **Loudest screen** | Shows the note and the frequency of the loudest band, or NO INPUT. |
| 2 | **Spectrum window** | Shows the bands now, with low notes at the left. An A marks each octave, and a red upright line marks the loudest frequency. Turn the wheel to go back, and double-click to return to now. |

#### How to find a hum

1. Hold the key of INPUT 1 to open the list of inputs.
2. Pick the source that you want to see.
3. Make the source quiet: no speech and no music.
4. Read the Loudest screen.
5. Look for more peaks at two and three times that frequency.

**Result:** A peak at 50 or 60 Hz with more peaks above it is a hum from the mains power.

#### How to find the frequency of feedback

1. Select the microphone or the mix as the input.
2. Let the feedback start for a moment, then turn the level down.
3. Turn the wheel on the Spectrum window to go back.
4. Read the Loudest screen at the red upright line.

**Result:** You know which frequency to cut in the equalizer.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The Loudest screen shows NO INPUT. | No input of the console is selected. | Hold the key of INPUT 1 and pick a source. |
| The curve does not move, but sound plays. | The window shows the past. | Double-click the Spectrum window. |
<!-- /made:manual -->

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the CM-5 Spectrum" height="560">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: SCANALYZERS in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number CM-5 for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#scanalyzers-2](https://xtm.wbsps.ca/#scanalyzers-2).

1. HOLD input key 1 to open the list.
2. PICK a source with sound.
3. WATCH the curve. The red line holds peaks.
4. TURN the wheel to see older sound.
5. PUSH twice on the window to see now.
6. WATCH the screen name the loudest note.
<!-- /made:use -->

## Controls

| Control | What it does |
|---|---|
| Screen | the loudest note and its frequency; NO INPUT when no sound comes |
| The window | the spectrum now, 30 Hz … 16 kHz, −96 … 0 dBFS; red: the peak of the last 3 s, and a mark at the loudest frequency. Wheel: back in time, 5 minutes at most. Double click: back to now |

## Ins and outs

<!-- made:io -->
In: audio; out: nothing.

It runs in the page of the XTM: no engine in the Audio Tap, so no MXL flow of its own.
<!-- /made:io -->

## Hooks and handles

<!-- made:hooks -->
### Face

| Export | File | What it is |
|---|---|---|
| `hertzText(hertz)` | [web/CM-5.ts](web/CM-5.ts) | Gives a frequency for the red screen: 440 → "440HZ", 4210 → "4.2KHZ". |
| `drawSpectrum(surface, rows)` | [web/CM-5.ts](web/CM-5.ts) | Draws the spectrum now (filled), its peak held over the last 3 seconds, and a mark at the loudest note. |
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
The example [docs/example.ts](docs/example.ts):

```ts
// Two seconds of a 440 hertz tone, drawn as CM-5 draws its spectrum.
import { ScanEngine } from '../../web/engine';
import { sized } from '../../web/kit';
import { drawSpectrum } from '../web/CM-5';

const engine = new ScanEngine(); // it needs no page: it runs in a worker or a test too
for (let at = 0; at < 96000; at += 1024) {
  const block = Float32Array.from({ length: 1024 }, (_, sampleIndex) => 0.2 * Math.sin((2 * Math.PI * 440 * (at + sampleIndex)) / 48000));
  engine.push(block, block, 48000); // left, right, the sample rate
}
const surface = sized(document.querySelector('canvas')!); // null while the canvas has no size
if (surface) drawSpectrum(surface, [...engine.history].reverse()); // the newest window first
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a face**: the XTM mounts this repo as `Scanalyzers.WBSps.ca/CM-5.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder.
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md).
<!-- /made:test -->

## Files

| File | Job |
|---|---|
| `module.json` | the card of the module: its board, its steps and its README come from it |
| `docs/example.ts` | the analysis and the drawing, without the bucket |
| `web/CM-5.ts` | the module's face and its drawing, mounted in [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) as `CM-5.WBSps.ca/`; it draws from that bucket's shared engine (`Scanalyzers.WBSps.ca/web/`), which the bucket's view runs once for all its modules |

See [TEST.md](TEST.md) for the test.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
