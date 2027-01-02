/**
 * A tiny 3 x 5 pixel font in the spirit of the Game Boy's character set.
 *
 * Each glyph is five rows of three pixels; `#` is ink. Text is drawn with
 * `fillRect` so it stays crisp when the canvas is scaled up.
 */

import { setFill } from './canvas.js';
import { COLORS } from './constants.js';

/** The ink pixel marker used inside glyph rows. */
const INK: string = '#';

/** A glyph row with no ink. */
const EMPTY_ROW: string = '...';

/** Pixel advance per character, including the one pixel gap. */
const GLYPH_WIDTH: number = 4;

const EMPTY_GLYPH: readonly string[] = [EMPTY_ROW, EMPTY_ROW, EMPTY_ROW, EMPTY_ROW, EMPTY_ROW];

const GLYPHS: ReadonlyMap<string, readonly string[]> = new Map([
  [' ', EMPTY_GLYPH],
  ['!', ['.#.', '.#.', '.#.', '...', '.#.']],
  ["'", ['.#.', '.#.', '...', '...', '...']],
  [',', ['...', '...', '...', '.#.', '#..']],
  ['-', ['...', '...', '###', '...', '...']],
  ['.', ['...', '...', '...', '...', '.#.']],
  ['/', ['..#', '..#', '.#.', '#..', '#..']],
  [':', ['...', '.#.', '...', '.#.', '...']],
  ['?', ['###', '..#', '.#.', '...', '.#.']],
  ['A', ['.#.', '#.#', '###', '#.#', '#.#']],
  ['B', ['##.', '#.#', '##.', '#.#', '##.']],
  ['C', ['.##', '#..', '#..', '#..', '.##']],
  ['D', ['##.', '#.#', '#.#', '#.#', '##.']],
  ['E', ['###', '#..', '##.', '#..', '###']],
  ['F', ['###', '#..', '##.', '#..', '#..']],
  ['G', ['.##', '#..', '#.#', '#.#', '.##']],
  ['H', ['#.#', '#.#', '###', '#.#', '#.#']],
  ['I', ['###', '.#.', '.#.', '.#.', '###']],
  ['J', ['..#', '..#', '..#', '#.#', '.#.']],
  ['K', ['#.#', '#.#', '##.', '#.#', '#.#']],
  ['L', ['#..', '#..', '#..', '#..', '###']],
  ['M', ['#.#', '###', '###', '#.#', '#.#']],
  ['N', ['##.', '#.#', '#.#', '#.#', '#.#']],
  ['O', ['.#.', '#.#', '#.#', '#.#', '.#.']],
  ['P', ['##.', '#.#', '##.', '#..', '#..']],
  ['Q', ['.#.', '#.#', '#.#', '##.', '.##']],
  ['R', ['##.', '#.#', '#.#', '#.#', '#.#']],
  ['S', ['.##', '#..', '.#.', '..#', '##.']],
  ['T', ['###', '.#.', '.#.', '.#.', '.#.']],
  ['U', ['#.#', '#.#', '#.#', '#.#', '###']],
  ['V', ['#.#', '#.#', '#.#', '.#.', '.#.']],
  ['W', ['#.#', '#.#', '###', '###', '#.#']],
  ['X', ['#.#', '#.#', '.#.', '#.#', '#.#']],
  ['Y', ['#.#', '#.#', '.#.', '.#.', '.#.']],
  ['Z', ['###', '..#', '.#.', '#..', '###']],
  ['0', ['###', '#.#', '#.#', '#.#', '###']],
  ['1', ['.#.', '##.', '.#.', '.#.', '###']],
  ['2', ['###', '..#', '###', '#..', '###']],
  ['3', ['###', '..#', '.##', '..#', '###']],
  ['4', ['#.#', '#.#', '###', '..#', '..#']],
  ['5', ['###', '#..', '###', '..#', '###']],
  ['6', ['###', '#..', '###', '#.#', '###']],
  ['7', ['###', '..#', '..#', '..#', '..#']],
  ['8', ['###', '#.#', '###', '#.#', '###']],
  ['9', ['###', '#.#', '###', '..#', '###']],
]);

/** Width of `text` in pixels at the given scale. */
const textWidth = (text: string, scale: number): number => text.length * GLYPH_WIDTH * scale - scale;

/** Fraction used to halve a measurement when centering. */
const HALF: number = 0.5;

/** Draws pixel-perfect text with its top-left corner at (`x`, `y`). */
const drawText = (
  context: Readonly<CanvasRenderingContext2D>,
  text: string,
  x: number,
  y: number,
  scale: number,
  color: string = COLORS.black,
): void => {
  const characters: readonly string[] = text.toUpperCase().split('');

  setFill(context, color);

  characters.forEach((character, index): void => {
    const glyph = GLYPHS.get(character) ?? GLYPHS.get('!') ?? EMPTY_GLYPH;
    const originX = x + index * GLYPH_WIDTH * scale;

    glyph.forEach((row, rowIndex): void => {
      row.split('').forEach((pixel, columnIndex): void => {
        if (pixel === INK) {
          context.fillRect(originX + columnIndex * scale, y + rowIndex * scale, scale, scale);
        }
      });
    });
  });
};

/** Draws text centered on `centerX`. */
const drawTextCentered = (
  context: Readonly<CanvasRenderingContext2D>,
  text: string,
  centerX: number,
  y: number,
  scale: number,
  color?: string,
): void => {
  const originX = Math.round(centerX - textWidth(text, scale) * HALF);

  drawText(context, text, originX, y, scale, color);
};

export { drawText, drawTextCentered, textWidth };
