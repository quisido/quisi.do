/**
 * Gameplay renderer for the rolling wave crests, kept in its own module so
 * `render.ts` stays within its line budget.
 */

import { setFill } from './canvas.js';
import { COLORS, HUD_TOP, SURF_LANE_Y } from './constants.js';
import type { Wave } from './types.js';

/** Wave crest jitter and geometry. */
const CREST_CENTER_DIVISOR: number = 2;
const DEFAULT_JITTER: number = 0.5;
const GAP_JITTER_THRESHOLD: number = 0.12;
const JITTER_SPREAD_OFFSET: number = 0.5;
const JITTER_SPREAD_SCALE: number = 2;
const CREST_HEIGHT_FLOOR: number = 0.7;
const CREST_HEIGHT_JITTER: number = 0.6;
const CREST_BOTTOM_MARGIN: number = 3;

/** Draws one rolling wave crest as a foam band of variable height. */
const drawWave = (context: Readonly<CanvasRenderingContext2D>, wave: Wave): void => {
  const left = wave.x - wave.width / CREST_CENTER_DIVISOR;
  const bottom = HUD_TOP - CREST_BOTTOM_MARGIN;
  const columns: readonly number[] = Array.from(
    { length: wave.width },
    (_unused: number, column: number): number => column,
  );

  columns.forEach((column): void => {
    const jitter = wave.jitter.at(column) ?? DEFAULT_JITTER;
    if (jitter < GAP_JITTER_THRESHOLD) {
      return; // Ragged gaps keep the crest from looking like a stripe.
    }

    /*
     * The crest line rides `wave.height` above the surf lane (ragged by the
     * column jitter), so taller swells visibly stand higher and lift Pikachu
     * further as they flow under him.
     */
    const x = Math.round(left + column + (jitter - JITTER_SPREAD_OFFSET) * JITTER_SPREAD_SCALE);
    const height = Math.round(wave.height * (CREST_HEIGHT_FLOOR + jitter * CREST_HEIGHT_JITTER));
    const top = SURF_LANE_Y - height;

    setFill(context, column === 0 || column === wave.width - 1 ? COLORS.seaLight : COLORS.foam);
    context.fillRect(x, top, 1, bottom - top);
  });
};

export { drawWave };
