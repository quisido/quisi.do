/**
 * Canvas renderer for the menu screens: the title / "Pikachu knows surf?"
 * prompt, the refusal gag, game over, and victory. The gameplay screen lives
 * in `render.ts`; shared texture helpers live in `texture.ts`.
 */

import { setFill } from './canvas.js';
import { COLORS, NO_BOX, SCREEN_HEIGHT, SCREEN_WIDTH, SEA_TOP, TWO_PI_MULTIPLIER, YES_BOX } from './constants.js';
import { drawTextCentered } from './font.js';
import type { SpriteSheet } from './sprites.js';
import { drawSpeckles, hash2 } from './texture.js';
import type { GameState } from './types.js';

/** Title plate. */
const TITLE_PLATE_X: number = 20;
const TITLE_PLATE_Y: number = 4;
const TITLE_PLATE_WIDTH: number = 120;
const TITLE_PLATE_HEIGHT: number = 30;
const TITLE_LINE_ONE_Y: number = 8;
const TITLE_LINE_TWO_Y: number = 19;
const TITLE_SCALE: number = 2;

/** The dialog box shared by the title and refusal screens. */
const DIALOG_X: number = 16;
const DIALOG_Y: number = 40;
const DIALOG_WIDTH: number = 128;
const DIALOG_HEIGHT: number = 26;
const DIALOG_LINE_ONE_Y: number = 45;
const DIALOG_LINE_TWO_Y: number = 54;

/** The yes/no prompt. */
const QUESTION_Y: number = 70;
const BUTTON_TEXT_Y_OFFSET: number = 4;
const BLINK_PERIOD: number = 0.8;
const BLINK_ON_DURATION: number = 0.55;
const BLINK_SHORT_ON_DURATION: number = 0.6;
const SCREEN_CENTER_DIVISOR: number = 2;
const BOX_BORDER: number = 2;
const BOX_INSET: number = 4;

/** Beach scene at the bottom of the title screen. */
const BEACH_SAND_TOP: number = 96;
const BEACH_SHORE_TOP_X: number = 100;
const BEACH_SHORE_BOTTOM_X: number = 56;
const BEACH_FOAM_COUNT: number = 24;
const BEACH_FOAM_SEED: number = 7;
const BEACH_FOAM_X: number = 64;
const BEACH_FOAM_SPREAD_X: number = 90;
const BEACH_FOAM_Y: number = 100;
const BEACH_FOAM_SPREAD_Y: number = 40;
const BEACH_HEAD_X: number = 76;
const BEACH_HEAD_Y: number = 108;
const BEACH_HEAD_SIZE: number = 8;
const BEACH_TOWEL_X: number = 70;
const BEACH_TOWEL_Y: number = 118;
const BEACH_TOWEL_WIDTH: number = 20;
const BEACH_TOWEL_HEIGHT: number = 2;

/** Game over screen. */
const GAMEOVER_TITLE_Y: number = 40;
const GAMEOVER_RAD_Y: number = 68;
const GAMEOVER_HI_Y: number = 78;
const GAMEOVER_PRESS_Y: number = 100;

/** Victory screen. */
const VICTORY_SUN_X: number = 132;
const VICTORY_SUN_Y: number = 18;
const VICTORY_SUN_RADIUS: number = 9;
const VICTORY_SHORE_Y: number = 100;
const VICTORY_SPECKLE_BOTTOM: number = 96;
const VICTORY_SPECKLE_SCROLL_RATE: number = 20;
const VICTORY_PALM_LEFT_X: number = 12;
const VICTORY_PALM_RIGHT_X: number = 128;
const VICTORY_PALM_Y: number = 80;
const VICTORY_BOARD_X: number = 68;
const VICTORY_BOARD_Y: number = 96;
const VICTORY_BODY_X: number = 70;
const VICTORY_BODY_Y: number = 80;
const VICTORY_TITLE_Y: number = 40;
const VICTORY_PLATE_X: number = 20;
const VICTORY_PLATE_Y: number = 48;
const VICTORY_PLATE_WIDTH: number = 120;
const VICTORY_PLATE_HEIGHT: number = 40;
const VICTORY_SCORE_Y: number = 53;
const VICTORY_RAD_Y: number = 63;
const VICTORY_HI_Y: number = 73;
const VICTORY_PRESS_Y: number = 116;

/** Draws a bordered box: border color outside, fill color inset by two pixels. */
const drawBox = (
  context: Readonly<CanvasRenderingContext2D>,
  x: number,
  y: number,
  width: number,
  height: number,
  border: string,
  fill: string,
): void => {
  setFill(context, border);
  context.fillRect(x, y, width, height);
  setFill(context, fill);
  context.fillRect(x + BOX_BORDER, y + BOX_BORDER, width - BOX_INSET, height - BOX_INSET);
};

/** Draws the beach vignette under the title screen's dialog. */
const drawBeachScene = (context: Readonly<CanvasRenderingContext2D>, sprites: SpriteSheet | null): void => {
  // Sand strip with a diagonal shoreline into the sea.
  setFill(context, COLORS.sand);
  context.fillRect(0, BEACH_SAND_TOP, SCREEN_WIDTH, SCREEN_HEIGHT - BEACH_SAND_TOP);
  setFill(context, COLORS.sea);
  context.beginPath();
  context.moveTo(BEACH_SHORE_TOP_X, BEACH_SAND_TOP);
  context.lineTo(SCREEN_WIDTH, BEACH_SAND_TOP);
  context.lineTo(SCREEN_WIDTH, SCREEN_HEIGHT);
  context.lineTo(BEACH_SHORE_BOTTOM_X, SCREEN_HEIGHT);
  context.closePath();
  context.fill();

  const foamIndexes: readonly number[] = Array.from(
    { length: BEACH_FOAM_COUNT },
    (_unused: number, index: number): number => index,
  );

  foamIndexes.forEach((index): void => {
    const roll = hash2(index, BEACH_FOAM_SEED);
    setFill(context, COLORS.foam);
    context.fillRect(
      BEACH_FOAM_X + Math.floor(roll * BEACH_FOAM_SPREAD_X),
      BEACH_FOAM_Y + Math.floor(roll * BEACH_FOAM_SPREAD_Y),
      1,
      1,
    );
  });

  const head: Readonly<HTMLImageElement> | undefined = sprites?.get('pikachu-head');
  if (head !== undefined) {
    context.drawImage(head, BEACH_HEAD_X, BEACH_HEAD_Y);
  } else {
    setFill(context, COLORS.yellow);
    context.fillRect(BEACH_HEAD_X, BEACH_HEAD_Y, BEACH_HEAD_SIZE, BEACH_HEAD_SIZE);
  }
  setFill(context, COLORS.foam);
  context.fillRect(BEACH_TOWEL_X, BEACH_TOWEL_Y, BEACH_TOWEL_WIDTH, BEACH_TOWEL_HEIGHT);
};

/** Draws the title screen, including the refusal gag after picking NO. */
const drawTitle = (context: Readonly<CanvasRenderingContext2D>, game: GameState, sprites: SpriteSheet | null): void => {
  const centerX = SCREEN_WIDTH / SCREEN_CENTER_DIVISOR;

  setFill(context, COLORS.black);
  context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

  // Title plate.
  drawBox(context, TITLE_PLATE_X, TITLE_PLATE_Y, TITLE_PLATE_WIDTH, TITLE_PLATE_HEIGHT, COLORS.yellow, COLORS.black);
  drawTextCentered(context, "PIKACHU'S", centerX, TITLE_LINE_ONE_Y, TITLE_SCALE, COLORS.orange);
  drawTextCentered(context, 'BEACH', centerX, TITLE_LINE_TWO_Y, TITLE_SCALE, COLORS.orange);

  if (game.phase === 'refused') {
    drawBox(context, DIALOG_X, DIALOG_Y, DIALOG_WIDTH, DIALOG_HEIGHT, COLORS.black, COLORS.white);
    drawTextCentered(context, 'AWW! PIKACHU WAS', centerX, DIALOG_LINE_ONE_Y, 1, COLORS.black);
    drawTextCentered(context, 'LOOKING FORWARD!', centerX, DIALOG_LINE_TWO_Y, 1, COLORS.black);
    drawBeachScene(context, sprites);
    return;
  }

  // Control pad dialog, like the original intro.
  drawBox(context, DIALOG_X, DIALOG_Y, DIALOG_WIDTH, DIALOG_HEIGHT, COLORS.black, COLORS.white);
  drawTextCentered(context, 'USE CONTROL PAD TO', centerX, DIALOG_LINE_ONE_Y, 1, COLORS.black);
  drawTextCentered(context, 'SURF RAD!', centerX, DIALOG_LINE_TWO_Y, 1, COLORS.black);

  drawTextCentered(context, 'PIKACHU KNOWS SURF?', centerX, QUESTION_Y, 1, COLORS.yellow);

  const blink = game.phaseTime % BLINK_PERIOD < BLINK_ON_DURATION;
  const buttonColor = blink ? COLORS.yellow : COLORS.white;
  const [yesX, yesY, yesWidth, yesHeight] = YES_BOX;
  const [noX, noY, noWidth, noHeight] = NO_BOX;

  drawBox(context, yesX, yesY, yesWidth, yesHeight, buttonColor, COLORS.black);
  drawTextCentered(
    context,
    'YES',
    yesX + yesWidth / SCREEN_CENTER_DIVISOR,
    yesY + BUTTON_TEXT_Y_OFFSET,
    1,
    buttonColor,
  );
  drawBox(context, noX, noY, noWidth, noHeight, COLORS.white, COLORS.black);
  drawTextCentered(context, 'NO', noX + noWidth / SCREEN_CENTER_DIVISOR, noY + BUTTON_TEXT_Y_OFFSET, 1, COLORS.white);

  drawBeachScene(context, sprites);
};

/** Draws the game over screen. */
const drawGameOver = (context: Readonly<CanvasRenderingContext2D>, game: GameState): void => {
  const centerX = SCREEN_WIDTH / SCREEN_CENTER_DIVISOR;

  setFill(context, COLORS.black);
  context.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
  drawTextCentered(context, 'GAME OVER', centerX, GAMEOVER_TITLE_Y, TITLE_SCALE, COLORS.red);
  drawTextCentered(context, `RAD: ${game.radness}`, centerX, GAMEOVER_RAD_Y, 1, COLORS.white);
  drawTextCentered(context, `HI: ${game.hiScore}`, centerX, GAMEOVER_HI_Y, 1, COLORS.yellow);
  if (game.phaseTime % 1 < BLINK_SHORT_ON_DURATION) {
    drawTextCentered(context, 'PRESS START', centerX, GAMEOVER_PRESS_Y, 1, COLORS.white);
  }
};

/** Draws the victory screen shown after reaching the shore. */
const drawVictory = (
  context: Readonly<CanvasRenderingContext2D>,
  game: GameState,
  sprites: SpriteSheet | null,
): void => {
  const centerX = SCREEN_WIDTH / SCREEN_CENTER_DIVISOR;

  setFill(context, COLORS.sky);
  context.fillRect(0, 0, SCREEN_WIDTH, SEA_TOP);
  setFill(context, COLORS.yellow);
  context.beginPath();
  context.arc(VICTORY_SUN_X, VICTORY_SUN_Y, VICTORY_SUN_RADIUS, 0, Math.PI * TWO_PI_MULTIPLIER);
  context.fill();
  setFill(context, COLORS.orange);
  context.beginPath();
  context.arc(VICTORY_SUN_X, VICTORY_SUN_Y, VICTORY_SUN_RADIUS, 0, Math.PI * TWO_PI_MULTIPLIER);
  context.stroke();

  setFill(context, COLORS.sea);
  context.fillRect(0, SEA_TOP, SCREEN_WIDTH, VICTORY_SHORE_Y - SEA_TOP);
  drawSpeckles(context, Math.floor(game.phaseTime * VICTORY_SPECKLE_SCROLL_RATE), VICTORY_SPECKLE_BOTTOM);

  const palm: Readonly<HTMLImageElement> | undefined = sprites?.get('palm');
  if (palm !== undefined) {
    context.drawImage(palm, VICTORY_PALM_LEFT_X, VICTORY_PALM_Y);
    context.drawImage(palm, VICTORY_PALM_RIGHT_X, VICTORY_PALM_Y);
  }

  setFill(context, COLORS.sand);
  context.fillRect(0, VICTORY_SHORE_Y, SCREEN_WIDTH, SCREEN_HEIGHT - VICTORY_SHORE_Y);

  const body: Readonly<HTMLImageElement> | undefined = sprites?.get('pikachu');
  const board: Readonly<HTMLImageElement> | undefined = sprites?.get('surfboard');
  if (body !== undefined && board !== undefined) {
    context.drawImage(board, VICTORY_BOARD_X, VICTORY_BOARD_Y);
    context.drawImage(body, VICTORY_BODY_X, VICTORY_BODY_Y);
  }

  drawTextCentered(context, 'YOU MADE IT!', centerX, VICTORY_TITLE_Y, 1, COLORS.black);
  drawBox(
    context,
    VICTORY_PLATE_X,
    VICTORY_PLATE_Y,
    VICTORY_PLATE_WIDTH,
    VICTORY_PLATE_HEIGHT,
    COLORS.black,
    COLORS.white,
  );
  drawTextCentered(context, `SCORE: ${game.finalScore}`, centerX, VICTORY_SCORE_Y, 1, COLORS.black);
  drawTextCentered(context, `RAD: ${game.radness}`, centerX, VICTORY_RAD_Y, 1, COLORS.black);
  drawTextCentered(context, `HI: ${game.hiScore}`, centerX, VICTORY_HI_Y, 1, COLORS.black);

  if (game.phaseTime % 1 < BLINK_SHORT_ON_DURATION) {
    drawTextCentered(context, 'PRESS START', centerX, VICTORY_PRESS_Y, 1, COLORS.black);
  }
};

export { drawGameOver, drawTitle, drawVictory };
