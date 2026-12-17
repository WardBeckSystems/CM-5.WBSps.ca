# CM-5.WBSps.ca

**CM-5 SPECTRUM**, a Code Module (software only) of the Ward-Beck XTM's SCANALYZERS bucket, 4 units wide: the loudest note and its frequency: the spectrum now (120 log bands, 30 Hz … 16 kHz, −96 … 0 dBFS), its peak held over 3 s red, the loudest frequency marked, an A on every octave (the Scanalyzer Examiner's spectrum, live).

It listens to what the XTM meters: the sound card, a browser tab or a flow from the Ward-Beck Audio Tap. It changes no sound.
It works only while it is on the screen.

To reuse it: the drawing is a plain function over a list of analysed windows. The analysis (`ScanEngine`) is in
[Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/Scanalyzers.WBSps.ca) (`web/engine.ts`), so take that repo with its modules.

## Controls

| Control | What it does |
|---|---|
| Screen | the loudest note and its frequency; NO INPUT when no sound comes |
| The window | the spectrum now, 30 Hz … 16 kHz, −96 … 0 dBFS; red: the peak of the last 3 s, and a mark at the loudest frequency. Wheel: back in time, 5 minutes at most. Double click: back to now |

## Files

| File | Job |
|---|---|
| `module.json` | the card of the module: its board, its steps and its README come from it |
| `docs/example.ts` | the analysis and the drawing, without the bucket |
| `web/CM-5.ts` | the module's face and its drawing, mounted in [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/Scanalyzers.WBSps.ca) as `CM-5.WBSps.ca/`; it draws from that bucket's shared engine (`Scanalyzers.WBSps.ca/web/`), which the bucket's view runs once for all its modules |

See [TEST.md](TEST.md) for the test.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
