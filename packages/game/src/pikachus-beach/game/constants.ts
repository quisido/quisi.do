/**
 * Shared tuning values and palette for the Pikachu's Beach clone.
 *
 * The screen is a native Game Boy Color frame buffer (160 x 144); the canvas is
 * scaled up by CSS with pixelated rendering. Every exported value carries an
 * explicit type annotation so declarations can be emitted in isolation.
 */

/** Native Game Boy Color frame buffer width, in pixels. */
const SCREEN_WIDTH: number = 160;

/** Native Game Boy Color frame buffer height, in pixels. */
const SCREEN_HEIGHT: number = 144;

/** Top edge of the sea plane, in pixels. */
const SEA_TOP: number = 36;

/** Top edge of the HUD band, in pixels. */
const HUD_TOP: number = 120;

/** The lane (depth line) Pikachu surfs along, in pixels. */
const SURF_LANE_Y: number = 96;

/** Pikachu's fixed horizontal position on screen, in pixels. */
const PIKACHU_X: number = 76;

/** Geometry of the title screen's YES button: x, y, width, height. */
const YES_BUTTON_X: number = 30;
const YES_BUTTON_Y: number = 78;
const BUTTON_WIDTH: number = 44;
const BUTTON_HEIGHT: number = 14;

/** Geometry of the title screen's NO button. */
const NO_BUTTON_X: number = 86;

/** Buttons on the title screen's yes/no prompt, as [x, y, width, height]. */
const YES_BOX: readonly [number, number, number, number] = [YES_BUTTON_X, YES_BUTTON_Y, BUTTON_WIDTH, BUTTON_HEIGHT];
const NO_BOX: readonly [number, number, number, number] = [NO_BUTTON_X, YES_BUTTON_Y, BUTTON_WIDTH, BUTTON_HEIGHT];

/** Frames per second the simulation steps at. */
const TICKS_PER_SECOND: number = 60;

/** Starting endurance, which doubles as the run timer (one point per frame). */
const START_HP: number = 6000;

/** World units from the start line to the shore. */
const RUN_LENGTH: number = 2600;

const BASE_SCROLL_SPEED: number = 26;
const MAX_SCROLL_SPEED: number = 64;

/** Scroll speed gained per completed flip on a safe landing. */
const FLIP_SCROLL_BONUS: number = 6;

/** Endurance lost when Pikachu eats the water. */
const WIPEOUT_HP_PENALTY: number = 400;

/** Seconds Pikachu stays submerged after a wipeout. */
const WIPEOUT_SECONDS: number = 1.1;

/** Gravity applied to hops, in pixels per second squared. */
const GRAVITY: number = 300;

/** Angular acceleration while a flip direction is held, in radians per second squared. */
const SPIN_ACCELERATION: number = 40;

/** Maximum spin rate, in radians per second. */
const MAX_SPIN_RATE: number = 11;

/** How fast the spin snaps to zero when the control pad is released. */
const SPIN_DECAY: number = 150;

/** Spin rate below which a landing is still considered controlled. */
const SAFE_SPIN_RATE: number = 5;

/** Largest landing misalignment (radians from the water tilt) that still sticks. */
const SAFE_TILT: number = 0.85;

/** Bonus radness for sticking any safe landing. */
const SAFE_LANDING_BONUS: number = 10;

/** Base crest heights in pixels for each wave size; each wave varies around its base. */
const SMALL_WAVE_HEIGHT: number = 10;
const MEDIUM_WAVE_HEIGHT: number = 16;
const LARGE_WAVE_HEIGHT: number = 24;
const WAVE_HEIGHTS: readonly [number, number, number] = [SMALL_WAVE_HEIGHT, MEDIUM_WAVE_HEIGHT, LARGE_WAVE_HEIGHT];

/** Launch velocity (pixels per second) granted when a crest throws Pikachu. */
const LAUNCH_VELOCITY_BASE: number = 90;
const LAUNCH_VELOCITY_PER_HEIGHT: number = 2.5;

/** Foam crest widths in pixels, indexed by wave size. */
const SMALL_WAVE_WIDTH: number = 12;
const MEDIUM_WAVE_WIDTH: number = 16;
const LARGE_WAVE_WIDTH: number = 22;
const WAVE_WIDTHS: readonly [number, number, number] = [SMALL_WAVE_WIDTH, MEDIUM_WAVE_WIDTH, LARGE_WAVE_WIDTH];

/** Multiplier turning `Math.PI` into a full circle angle. */
const TWO_PI_MULTIPLIER: number = 2;

/** GBC flavoured palette sampled from the original minigame. */
const COLORS = {
  sky: '#f8f8f8',
  seaDeep: '#3880c8',
  sea: '#4898e0',
  seaLight: '#78c0f0',
  foam: '#f8f8f8',
  sand: '#f8d878',
  sandShade: '#d8a838',
  yellow: '#f8d030',
  gold: '#d89818',
  orange: '#f89818',
  blue: '#4898e0',
  darkBlue: '#2868b0',
  black: '#181818',
  white: '#f8f8f8',
  red: '#d82828',
  green: '#287038',
} as const;

export {
  BASE_SCROLL_SPEED,
  COLORS,
  FLIP_SCROLL_BONUS,
  GRAVITY,
  HUD_TOP,
  LARGE_WAVE_WIDTH,
  LAUNCH_VELOCITY_BASE,
  LAUNCH_VELOCITY_PER_HEIGHT,
  MAX_SCROLL_SPEED,
  MAX_SPIN_RATE,
  MEDIUM_WAVE_WIDTH,
  NO_BOX,
  PIKACHU_X,
  RUN_LENGTH,
  SAFE_LANDING_BONUS,
  SAFE_SPIN_RATE,
  SAFE_TILT,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  SEA_TOP,
  SMALL_WAVE_HEIGHT,
  SMALL_WAVE_WIDTH,
  SPIN_ACCELERATION,
  SPIN_DECAY,
  START_HP,
  SURF_LANE_Y,
  TICKS_PER_SECOND,
  TWO_PI_MULTIPLIER,
  WAVE_HEIGHTS,
  WAVE_WIDTHS,
  WIPEOUT_HP_PENALTY,
  WIPEOUT_SECONDS,
  YES_BOX,
};
