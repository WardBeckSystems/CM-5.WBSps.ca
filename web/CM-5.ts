/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * CM-5 SPECTRUM: the spectrum now, its held peak, and the loudest note marked.
 *
 * Why: one module, one repo (CM = Code Module, software only). Used by: Scanalyzers.WBSps.ca/web/index.ts (the rack), where this repo is mounted as `CM-5.WBSps.ca/`.
 */
import { BANDS, DECIBEL_FLOOR, type AnalysisWindow } from '../../web/engine';
import { LABEL, fx, octaveMarks, type G } from '../../web/kit';

/** Gives a frequency for the red screen: 440 → "440HZ", 4210 → "4.2KHZ". Why: the screen of CM-5 shows the loudest frequency. */
export function hzText(hz: number): string {
  return hz >= 10000 ? `${(hz / 1000).toFixed(0)}KHZ` : hz >= 1000 ? `${(hz / 1000).toFixed(1)}KHZ` : `${Math.round(hz)}HZ`;
}

/** Draws the spectrum now (filled), its peak held over the last 3 s, and a mark at the loudest note. Why: the history window of CM-5. */
export function drawSpectrum(g: G, rows: AnalysisWindow[]): void {
  const { ctx, w, h } = g;
  const now = rows[0];
  const top = 4, bot = h - 12, ph = bot - top;
  // A dB line each 12 dB, with a label at the right.
  ctx.font = LABEL; ctx.textAlign = 'right';
  for (let d = 0; d >= DECIBEL_FLOOR; d -= 12) {
    const y = top + (d / DECIBEL_FLOOR) * ph;
    ctx.fillStyle = g.dim; ctx.fillRect(0, Math.round(y), w, 1);
    if (d > DECIBEL_FLOOR) { ctx.fillStyle = g.ink; ctx.fillText(`${d}`, w - 2, y + 9); }
  }
  octaveMarks(g, top, bot);
  if (!now) return;
  const y = (v: number) => bot - (v / 255) * ph;
  const bx = (b: number) => ((b + 0.5) / BANDS) * w;
  // The held peak: the loudest of each band in the last 30 windows.
  const hold = new Uint8Array(BANDS);
  for (const r of rows.slice(0, 30)) for (let b = 0; b < BANDS; b++) if (r.spectrum[b]! > hold[b]!) hold[b] = r.spectrum[b]!;
  ctx.beginPath(); ctx.moveTo(0, bot);
  for (let b = 0; b < BANDS; b++) ctx.lineTo(bx(b), y(now.spectrum[b]!));
  ctx.lineTo(w, bot); ctx.closePath();
  ctx.fillStyle = g.mark; ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1;
  ctx.strokeStyle = g.mark; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath();
  for (let b = 0; b < BANDS; b++) (b ? ctx.lineTo : ctx.moveTo).call(ctx, bx(b), y(hold[b]!));
  ctx.strokeStyle = g.red; ctx.lineWidth = 1; ctx.stroke();
  if (now.peakHertz > 0) { ctx.fillStyle = g.red; ctx.fillRect(Math.round(fx(now.peakHertz) * w) - 1, top, 2, ph); }
}
