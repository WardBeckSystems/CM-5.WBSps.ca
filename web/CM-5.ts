/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CM-5 SPECTRUM: the spectrum now, its held peak, and the loudest note marked.
 *
 * Why: one module, one repository (CM = Code Module, software only). Used by: SUB MODULE - Scanalyzers.WBSps.ca/web/index.ts (the rack), where this repository is mounted as `SUB MODULE - CM-5.WBSps.ca/`.
 */
import { BANDS, DECIBEL_FLOOR, type AnalysisWindow } from '../../web/engine';
import { LABEL, frequencyPosition, octaveMarks, type Surface } from '../../web/kit';

/** Gives a frequency for the red screen: 440 → "440HZ", 4210 → "4.2KHZ". Why: the screen of CM-5 shows the loudest frequency. */
export function hertzText(hertz: number): string {
  return hertz >= 10000 ? `${(hertz / 1000).toFixed(0)}KHZ` : hertz >= 1000 ? `${(hertz / 1000).toFixed(1)}KHZ` : `${Math.round(hertz)}HZ`;
}

/** Draws the spectrum now (filled), its peak held over the last 3 seconds, and a mark at the loudest note. Why: the history window of CM-5. */
export function drawSpectrum(surface: Surface, rows: AnalysisWindow[]): void {
  const { context, width, height } = surface;
  const now = rows[0];
  const top = 4, bottom = height - 12, plotHeight = bottom - top;
  // A decibel line each 12 decibels, with a label at the right.
  context.font = LABEL; context.textAlign = 'right';
  for (let decibels = 0; decibels >= DECIBEL_FLOOR; decibels -= 12) {
    const lineTop = top + (decibels / DECIBEL_FLOOR) * plotHeight;
    context.fillStyle = surface.dim; context.fillRect(0, Math.round(lineTop), width, 1);
    if (decibels > DECIBEL_FLOOR) { context.fillStyle = surface.ink; context.fillText(`${decibels}`, width - 2, lineTop + 9); }
  }
  octaveMarks(surface, top, bottom);
  if (!now) return;
  const vertical = (level: number) => bottom - (level / 255) * plotHeight;
  const bandCentre = (band: number) => ((band + 0.5) / BANDS) * width;
  // The held peak: the loudest of each band in the last 30 windows.
  const hold = new Uint8Array(BANDS);
  for (const row of rows.slice(0, 30)) for (let band = 0; band < BANDS; band++) if (row.spectrum[band]! > hold[band]!) hold[band] = row.spectrum[band]!;
  context.beginPath(); context.moveTo(0, bottom);
  for (let band = 0; band < BANDS; band++) context.lineTo(bandCentre(band), vertical(now.spectrum[band]!));
  context.lineTo(width, bottom); context.closePath();
  context.fillStyle = surface.mark; context.globalAlpha = 0.35; context.fill(); context.globalAlpha = 1;
  context.strokeStyle = surface.mark; context.lineWidth = 1.5; context.stroke();
  context.beginPath();
  for (let band = 0; band < BANDS; band++) (band ? context.lineTo : context.moveTo).call(context, bandCentre(band), vertical(hold[band]!));
  context.strokeStyle = surface.red; context.lineWidth = 1; context.stroke();
  if (now.peakHertz > 0) { context.fillStyle = surface.red; context.fillRect(Math.round(frequencyPosition(now.peakHertz) * width) - 1, top, 2, plotHeight); }
}
