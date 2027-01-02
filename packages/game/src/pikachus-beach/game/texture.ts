/**
 * Deterministic texture primitives shared by the gameplay renderer and the
 * title-screen beach scene: a 2D integer hash plus the scrolling water
 * speckles that give the sea its GBC texture.
 */

import { setFill } from './canvas.js';
import { COLORS, HUD_TOP, SCREEN_WIDTH, SEA_TOP } from './constants.js';

/** Multipliers and bit shifts of the integer hash behind the speckles. */
const HASH_X_MULTIPLIER: number = 374761393;
const HASH_Y_MULTIPLIER: number = 668265263;
const HASH_A_SHIFT: number = 13;
const HASH_B_MULTIPLIER: number = 1274126177;
const HASH_C_SHIFT: number = 16;
const HASH_DIVISOR: number = 4294967296;

/** Speckle grid geometry. */
const SPECKLE_START_X: number = -8;
const SPECKLE_COLUMN_STEP: number = 8;
const SPECKLE_ROW_OFFSET: number = 3;
const SPECKLE_ROW_START: number = SEA_TOP + SPECKLE_ROW_OFFSET;
const SPECKLE_ROW_STEP: number = 6;
const SPECKLE_BOTTOM_MARGIN: number = 5;

/** Speckle appearance thresholds. */
const SPECKLE_COVERAGE: number = 0.55;
const SPECKLE_FOAM_RATIO: number = 0.27;
const SPECKLE_DOT_SPREAD_X: number = 8;
const SPECKLE_DOT_SPREAD_Y: number = 97;
const SPECKLE_DOT_ROW_WRAP: number = 4;

/** Default speckle bottom edge: just above the HUD band. */
const SPECKLE_DEFAULT_BOTTOM: number = HUD_TOP - SPECKLE_BOTTOM_MARGIN;

/** Deterministic 2D hash in [0, 1) for the water speckle texture. */
const hash2 = (x: number, y: number): number => {
  const mixed = Math.imul(HASH_X_MULTIPLIER, x) + Math.imul(HASH_Y_MULTIPLIER, y);
  const folded = Math.imul(mixed ^ (mixed >>> HASH_A_SHIFT), HASH_B_MULTIPLIER);
  return ((folded ^ (folded >>> HASH_C_SHIFT)) >>> 0) / HASH_DIVISOR;
};

/** Draws the scrolling speckle texture across the sea plane. */
const drawSpeckles = (
  context: Readonly<CanvasRenderingContext2D>,
  offset: number,
  bottom: number = SPECKLE_DEFAULT_BOTTOM,
): void => {
  const columnCount = Math.ceil((SCREEN_WIDTH - SPECKLE_START_X) / SPECKLE_COLUMN_STEP);
  const columns: readonly number[] = Array.from(
    { length: columnCount },
    (_unused: number, column: number): number => column,
  );

  columns.forEach((column): void => {
    const screenX = SPECKLE_START_X + column * SPECKLE_COLUMN_STEP;
    const rowCount = Math.ceil((bottom - SPECKLE_ROW_START) / SPECKLE_ROW_STEP);
    const rows: readonly number[] = Array.from({ length: rowCount }, (_unused: number, row: number): number => row);

    rows.forEach((row): void => {
      const screenY = SPECKLE_ROW_START + row * SPECKLE_ROW_STEP;
      const tileX = Math.floor((screenX + offset) / SPECKLE_COLUMN_STEP);
      const tileY = Math.floor((screenY - SEA_TOP) / SPECKLE_ROW_STEP);
      const roll = hash2(tileX, tileY);

      if (roll < SPECKLE_COVERAGE) {
        setFill(context, roll < SPECKLE_FOAM_RATIO ? COLORS.foam : COLORS.seaLight);
        context.fillRect(
          screenX + Math.floor(roll * SPECKLE_DOT_SPREAD_X),
          screenY + (Math.floor(roll * SPECKLE_DOT_SPREAD_Y) % SPECKLE_DOT_ROW_WRAP),
          1,
          1,
        );
      }
    });
  });
};

export { drawSpeckles, hash2 };
