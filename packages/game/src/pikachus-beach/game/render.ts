/**
 * Canvas renderer for the gameplay screen. Menu screens live in
 * `render-screens.ts`, the speckle texture in `texture.ts`, and all canvas
 * state writes funnel through `canvas.ts` (house style: no magic numbers).
 */

import { setFill, setSmoothing } from './canvas.js';
import {
  COLORS,
  HUD_TOP,
  PIKACHU_X,
  RUN_LENGTH,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  SEA_TOP,
  SURF_LANE_Y,
  TWO_PI_MULTIPLIER,
} from './constants.js';
import { drawText, drawTextCentered } from './font.js';
import { drawGameOver, drawTitle, drawVictory } from './render-screens.js';
import { drawWave } from './render-waves.js';
import type { SpriteSheet } from './sprites.js';
import { drawSpeckles } from './texture.js';
import type { GameState } from './types.js';

/** Idle bob and tilt while surfing. */
const IDLE_BOB_FREQUENCY: number = 6;
const IDLE_BOB_AMPLITUDE: number = 1.5;
const IDLE_TILT_FREQUENCY: number = 3;
const IDLE_TILT_AMPLITUDE: number = 0.05;

/** Churn of water where Pikachu went under during a wipeout. */
const CHURN_X_OFFSET: number = 8;
const CHURN_Y_OFFSET: number = 2;
const CHURN_WIDTH: number = 16;
const CHURN_HEIGHT: number = 3;
const CHURN_INNER_X_OFFSET: number = 4;
const CHURN_INNER_WIDTH: number = 8;
const CHURN_INNER_HEIGHT: number = 2;

/** Shadow Pikachu casts on the water while airborne. */
const SHADOW_X_OFFSET: number = 6;
const SHADOW_Y_OFFSET: number = 4;
const SHADOW_WIDTH: number = 12;
const SHADOW_HEIGHT: number = 2;

/** Sprite placement relative to Pikachu's lane anchor. */
const BOARD_IMAGE_X: number = -12;
const BODY_IMAGE_X: number = -10;
const BODY_IMAGE_Y: number = -16;

/** Placeholder shapes drawn until the real sprites load. */
const FALLBACK_BOARD_Y: number = 3;
const FALLBACK_BOARD_RADIUS_X: number = 11;
const FALLBACK_BOARD_RADIUS_Y: number = 3;
const FALLBACK_BODY_Y: number = -6;
const FALLBACK_BODY_RADIUS: number = 6;
const FALLBACK_EYE_X: number = 2;
const FALLBACK_EYE_Y: number = -8;

/** HUD layout: palm icon, progress track, and HP counter. */
const HUD_PALM_X: number = 4;
const HUD_PALM_Y_OFFSET: number = 4;
const HUD_PALM_FALLBACK_X: number = 6;
const HUD_PALM_FALLBACK_Y_OFFSET: number = 6;
const HUD_PALM_FALLBACK_WIDTH: number = 10;
const HUD_PALM_FALLBACK_HEIGHT: number = 2;
const HUD_TRUNK_X: number = 10;
const HUD_TRUNK_Y_OFFSET: number = 8;
const HUD_TRUNK_WIDTH: number = 2;
const HUD_TRUNK_HEIGHT: number = 12;
const TRACK_LEFT: number = 26;
const TRACK_RIGHT: number = 98;
const TRACK_Y_OFFSET: number = 16;
const TRACK_TICK_Y_OFFSET: number = 13;
const TRACK_TICK_HEIGHT: number = 6;
const HEAD_MARKER_X_OFFSET: number = 4;
const HEAD_MARKER_Y_OFFSET: number = 8;
const HEAD_MARKER_FALLBACK_OFFSET: number = 2;
const HEAD_MARKER_FALLBACK_Y_OFFSET: number = 10;
const HEAD_MARKER_FALLBACK_SIZE: number = 4;
const HP_TEXT_X: number = 104;
const HP_TEXT_Y_OFFSET: number = 11;

/** Gameplay screen text and fallback shapes. */
const RAD_TEXT_X: number = 4;
const RAD_TEXT_Y: number = 4;
const CLOUD_FALLBACK_Y_OFFSET: number = 3;
const CLOUD_FALLBACK_WIDTH: number = 20;
const CLOUD_FALLBACK_HEIGHT: number = 4;
const PARTICLE_BIG_TTL: number = 0.25;
const PARTICLE_BIG_SIZE: number = 2;

/** Draws Pikachu on the surfboard, or the churn left by a wipeout. */
const drawPikachu = (
  context: Readonly<CanvasRenderingContext2D>,
  game: GameState,
  sprites: SpriteSheet | null,
): void => {
  const { pikachu } = game;
  if (pikachu.wipeout > 0) {
    // Submerged: just the churn of water where Pikachu went under.
    setFill(context, COLORS.foam);
    context.fillRect(PIKACHU_X - CHURN_X_OFFSET, SURF_LANE_Y + CHURN_Y_OFFSET, CHURN_WIDTH, CHURN_HEIGHT);
    context.fillRect(PIKACHU_X - CHURN_INNER_X_OFFSET, SURF_LANE_Y - 1, CHURN_INNER_WIDTH, CHURN_INNER_HEIGHT);
    return;
  }

  const bob = pikachu.airborne ? 0 : Math.sin(game.phaseTime * IDLE_BOB_FREQUENCY) * IDLE_BOB_AMPLITUDE;
  const tilt = pikachu.airborne ? 0 : Math.sin(game.phaseTime * IDLE_TILT_FREQUENCY) * IDLE_TILT_AMPLITUDE;

  if (pikachu.airborne) {
    setFill(context, COLORS.darkBlue);
    context.fillRect(PIKACHU_X - SHADOW_X_OFFSET, SURF_LANE_Y + SHADOW_Y_OFFSET, SHADOW_WIDTH, SHADOW_HEIGHT);
  }

  context.save();
  context.translate(PIKACHU_X, Math.round(SURF_LANE_Y - pikachu.hop + bob));
  context.rotate(pikachu.rotation + tilt);

  const board: Readonly<HTMLImageElement> | undefined = sprites?.get('surfboard');
  const body: Readonly<HTMLImageElement> | undefined = sprites?.get('pikachu');
  if (board !== undefined && body !== undefined) {
    context.drawImage(board, BOARD_IMAGE_X, 0);
    context.drawImage(body, BODY_IMAGE_X, BODY_IMAGE_Y);
  } else {
    setFill(context, COLORS.darkBlue);
    context.beginPath();
    context.ellipse(
      0,
      FALLBACK_BOARD_Y,
      FALLBACK_BOARD_RADIUS_X,
      FALLBACK_BOARD_RADIUS_Y,
      0,
      0,
      Math.PI * TWO_PI_MULTIPLIER,
    );
    context.fill();
    setFill(context, COLORS.yellow);
    context.beginPath();
    context.ellipse(0, FALLBACK_BODY_Y, FALLBACK_BODY_RADIUS, FALLBACK_BODY_RADIUS, 0, 0, Math.PI * TWO_PI_MULTIPLIER);
    context.fill();
    setFill(context, COLORS.black);
    context.fillRect(FALLBACK_EYE_X, FALLBACK_EYE_Y, 1, 1);
  }

  context.restore();
};

/** Draws the bottom HUD band: palm icon, progress track, and HP counter. */
const drawHud = (context: Readonly<CanvasRenderingContext2D>, game: GameState, sprites: SpriteSheet | null): void => {
  setFill(context, COLORS.white);
  context.fillRect(0, HUD_TOP, SCREEN_WIDTH, SCREEN_HEIGHT - HUD_TOP);
  setFill(context, COLORS.black);
  context.fillRect(0, HUD_TOP, SCREEN_WIDTH, 1);

  const palm: Readonly<HTMLImageElement> | undefined = sprites?.get('palm');
  if (palm !== undefined) {
    context.drawImage(palm, HUD_PALM_X, HUD_TOP + HUD_PALM_Y_OFFSET);
  } else {
    setFill(context, COLORS.green);
    context.fillRect(
      HUD_PALM_FALLBACK_X,
      HUD_TOP + HUD_PALM_FALLBACK_Y_OFFSET,
      HUD_PALM_FALLBACK_WIDTH,
      HUD_PALM_FALLBACK_HEIGHT,
    );
    setFill(context, COLORS.sandShade);
    context.fillRect(HUD_TRUNK_X, HUD_TOP + HUD_TRUNK_Y_OFFSET, HUD_TRUNK_WIDTH, HUD_TRUNK_HEIGHT);
  }

  // Progress track from the start line to the shore.
  setFill(context, COLORS.black);
  context.fillRect(TRACK_LEFT, HUD_TOP + TRACK_Y_OFFSET, TRACK_RIGHT - TRACK_LEFT, 1);
  context.fillRect(TRACK_LEFT, HUD_TOP + TRACK_TICK_Y_OFFSET, 1, TRACK_TICK_HEIGHT);
  context.fillRect(TRACK_RIGHT, HUD_TOP + TRACK_TICK_Y_OFFSET, 1, TRACK_TICK_HEIGHT);

  const progress = Math.min(1, game.distance / RUN_LENGTH);
  const markerX = TRACK_LEFT + Math.round(progress * (TRACK_RIGHT - TRACK_LEFT));
  const head: Readonly<HTMLImageElement> | undefined = sprites?.get('pikachu-head');
  if (head !== undefined) {
    context.drawImage(head, markerX - HEAD_MARKER_X_OFFSET, HUD_TOP + HEAD_MARKER_Y_OFFSET);
  } else {
    setFill(context, COLORS.yellow);
    context.fillRect(
      markerX - HEAD_MARKER_FALLBACK_OFFSET,
      HUD_TOP + HEAD_MARKER_FALLBACK_Y_OFFSET,
      HEAD_MARKER_FALLBACK_SIZE,
      HEAD_MARKER_FALLBACK_SIZE,
    );
  }

  drawText(context, `HP: ${Math.ceil(game.hp)}`, HP_TEXT_X, HUD_TOP + HP_TEXT_Y_OFFSET, 1, COLORS.black);
};

/** Draws the full gameplay screen. */
const drawPlaying = (
  context: Readonly<CanvasRenderingContext2D>,
  game: GameState,
  sprites: SpriteSheet | null,
): void => {
  setFill(context, COLORS.sky);
  context.fillRect(0, 0, SCREEN_WIDTH, SEA_TOP);

  game.clouds.forEach((cloud): void => {
    const sprite: Readonly<HTMLImageElement> | undefined = sprites?.get(cloud.variant === 0 ? 'cloud-a' : 'cloud-b');
    if (sprite !== undefined) {
      context.drawImage(sprite, Math.round(cloud.x), Math.round(cloud.y));
    } else {
      setFill(context, COLORS.white);
      context.fillRect(
        Math.round(cloud.x),
        Math.round(cloud.y) + CLOUD_FALLBACK_Y_OFFSET,
        CLOUD_FALLBACK_WIDTH,
        CLOUD_FALLBACK_HEIGHT,
      );
    }
  });

  setFill(context, COLORS.sea);
  context.fillRect(0, SEA_TOP, SCREEN_WIDTH, HUD_TOP - SEA_TOP);
  setFill(context, COLORS.darkBlue);
  context.fillRect(0, SEA_TOP, SCREEN_WIDTH, 1);
  drawSpeckles(context, Math.floor(game.speckleOffset));
  game.waves.forEach((wave): void => {
    drawWave(context, wave);
  });

  drawPikachu(context, game, sprites);

  setFill(context, COLORS.foam);
  game.particles.forEach((particle): void => {
    const size = particle.ttl > PARTICLE_BIG_TTL ? PARTICLE_BIG_SIZE : 1;
    context.fillRect(Math.round(particle.x), Math.round(particle.y), size, size);
  });

  game.popups.forEach((popup): void => {
    drawTextCentered(context, popup.text, popup.x, Math.round(popup.y), 1, COLORS.black);
  });

  drawText(context, `RAD: ${game.radness}`, RAD_TEXT_X, RAD_TEXT_Y, 1, COLORS.black);
  drawHud(context, game, sprites);
};

/** Draws the whole screen for the current phase. */
const renderGame = (
  context: Readonly<CanvasRenderingContext2D>,
  game: GameState,
  sprites: SpriteSheet | null,
): void => {
  setSmoothing(context, false);

  switch (game.phase) {
    case 'title':
    case 'refused':
      drawTitle(context, game, sprites);
      break;
    case 'playing':
      drawPlaying(context, game, sprites);
      break;
    case 'gameover':
      drawGameOver(context, game);
      break;
    case 'victory':
      drawVictory(context, game, sprites);
      break;
  }
};

export { renderGame };
