/**
 * Pikachu's ride physics: swell lifts, crest launches, mid-air spins, and
 * landings.
 *
 * The simulation is pure: every helper returns fresh state instead of
 * mutating, and the shell only ever sees snapshots.
 */

import {
  BASE_SCROLL_SPEED,
  FLIP_SCROLL_BONUS,
  GRAVITY,
  LAUNCH_VELOCITY_BASE,
  LAUNCH_VELOCITY_PER_HEIGHT,
  MAX_SCROLL_SPEED,
  MAX_SPIN_RATE,
  PIKACHU_X,
  SAFE_LANDING_BONUS,
  SAFE_SPIN_RATE,
  SPIN_ACCELERATION,
  SPIN_DECAY,
  WIPEOUT_HP_PENALTY,
  WIPEOUT_SECONDS,
} from './constants.js';
import { createPopup, createSplash } from './effects.js';
import { flipLabel, flipPoints } from './scoring.js';
import type { FlipDirection, GameEvent, GameState, InputState, PikachuState, StepResult } from './types.js';
import { waveSurfaceAt } from './waves.js';

/** Full circle in radians; one completed rotation per accumulated turn. */
const TAU: number = Math.PI + Math.PI;

/** Distance lost when Pikachu eats the water. */
const WIPEOUT_DISTANCE_PENALTY: number = 250;

/** Splash sizes for launch, safe landing, and wipeout. */
const LAUNCH_SPLASH_COUNT: number = 6;
const SAFE_LANDING_SPLASH_COUNT: number = 8;
const WIPEOUT_SPLASH_COUNT: number = 14;

/** Clamps a spin rate to the +/- maximum. */
const clampSpinRate = (rate: number): number => Math.max(-MAX_SPIN_RATE, Math.min(MAX_SPIN_RATE, rate));

/** The held input's direction, or the previous one while coasting. */
const nextSpinDirection = (previous: FlipDirection | null, spinInput: number): FlipDirection | null => {
  if (spinInput === 0) {
    return previous;
  }
  return spinInput > 0 ? 'right' : 'left';
};

/** Accelerates while a direction is held; snapping to a stop while coasting. */
const spunRate = (current: number, spinInput: number, dt: number): number => {
  if (spinInput === 0) {
    const decay = Math.min(Math.abs(current), SPIN_DECAY * dt);
    return current - Math.sign(current) * decay;
  }
  return clampSpinRate(current + spinInput * SPIN_ACCELERATION * dt);
};

/** A fresh Pikachu surfing the lane. */
const createPikachu = (): PikachuState => ({
  hop: 0,
  velocity: 0,
  airborne: false,
  rotation: 0,
  spinRate: 0,
  spinDirection: null,
  spinAccumulation: 0,
  flips: [],
  wipeout: 0,
});

/** Resets the ride state when a crest throws Pikachu off its peak. */
const launchPikachu = (pikachu: PikachuState, height: number): PikachuState => ({
  ...pikachu,
  airborne: true,
  velocity: LAUNCH_VELOCITY_BASE + height * LAUNCH_VELOCITY_PER_HEIGHT,
  spinRate: 0,
  spinDirection: null,
  spinAccumulation: 0,
  flips: [],
});

/** Tangled in the spin: Pikachu eats the water. */
const wipeoutLanding = (game: GameState, pikachu: PikachuState, random: () => number): StepResult => ({
  state: {
    ...game,
    pikachu: { ...pikachu, wipeout: WIPEOUT_SECONDS },
    hp: Math.max(0, game.hp - WIPEOUT_HP_PENALTY),
    distance: Math.max(0, game.distance - WIPEOUT_DISTANCE_PENALTY),
    scrollSpeed: BASE_SCROLL_SPEED,
    popups: [...game.popups, createPopup('OOPS!')],
    particles: [...game.particles, ...createSplash(random, WIPEOUT_SPLASH_COUNT)],
  },
  events: [{ type: 'wipeout' }],
});

/** Stuck the landing: bank the radness and speed up a little. */
const safeLanding = (game: GameState, pikachu: PikachuState, random: () => number): StepResult => {
  const points = flipPoints(pikachu.flips);
  const label = pikachu.flips.length === 0 ? 'RAD!' : `${flipLabel(pikachu.flips)} +${points}`;

  return {
    state: {
      ...game,
      pikachu,
      radness: game.radness + points + SAFE_LANDING_BONUS,
      scrollSpeed: Math.min(MAX_SCROLL_SPEED, game.scrollSpeed + FLIP_SCROLL_BONUS * pikachu.flips.length),
      popups: [...game.popups, createPopup(label)],
      particles: [...game.particles, ...createSplash(random, SAFE_LANDING_SPLASH_COUNT)],
    },
    events: [{ type: 'land', points }],
  };
};

/** Scores the touchdown and clears the spin state either way. */
const landPikachu = (game: GameState, random: () => number): StepResult => {
  const landed: PikachuState = {
    ...game.pikachu,
    hop: 0,
    velocity: 0,
    airborne: false,
    rotation: 0,
    spinRate: 0,
    spinDirection: null,
    spinAccumulation: 0,
    flips: [],
  };

  const scored = Math.abs(game.pikachu.spinRate) > SAFE_SPIN_RATE ? wipeoutLanding : safeLanding;

  return scored({ ...game, pikachu: landed }, landed, random);
};

/**
 * Riding a swell: its leading face lifts Pikachu as it flows under him, then
 * the crest throws him off its peak once it has passed his lane. Spin inputs
 * are only live in the air, after the crest has left him.
 */
const stepSurfing = (game: GameState, random: () => number): StepResult => {
  const { pikachu } = game;

  const thrown = game.waves.find((wave) => wave.previousX >= PIKACHU_X && wave.x < PIKACHU_X);
  if (thrown !== undefined) {
    return {
      state: {
        ...game,
        pikachu: launchPikachu(pikachu, thrown.height),
        particles: [...game.particles, ...createSplash(random, LAUNCH_SPLASH_COUNT)],
      },
      events: [],
    };
  }

  const riding = game.waves.find((wave) => wave.x >= PIKACHU_X && wave.x - PIKACHU_X <= wave.width);
  if (riding !== undefined) {
    const surface = waveSurfaceAt(riding, PIKACHU_X);
    return { state: { ...game, pikachu: { ...pikachu, hop: surface, velocity: 0 } }, events: [] };
  }

  // No swell beneath him: settle back onto the flat lane.
  if (pikachu.hop === 0 && pikachu.velocity === 0) {
    return { state: game, events: [] };
  }

  return { state: { ...game, pikachu: { ...pikachu, hop: 0, velocity: 0 } }, events: [] };
};

/** Mid-air: spin, count flips, fall, and maybe stick the landing. */
const stepAirborne = (game: GameState, input: InputState, dt: number, random: () => number): StepResult => {
  const { pikachu } = game;
  const spinInput = (input.right ? 1 : 0) + (input.left ? -1 : 0);

  const rate = spunRate(pikachu.spinRate, spinInput, dt);
  const direction = nextSpinDirection(pikachu.spinDirection, spinInput);

  const rotation = pikachu.rotation + rate * dt;
  const accumulation = pikachu.spinAccumulation + Math.abs(rate) * dt;
  const completed = Math.floor(accumulation / TAU);

  /*
   * Switching direction mid-air is allowed; the last direction spun is the
   * one the completed rotations get recorded under.
   */
  const flips: readonly FlipDirection[] = Array.from({ length: completed }, (): FlipDirection => direction ?? 'right');
  const events: readonly GameEvent[] = flips.map((): GameEvent => ({ type: 'flip' }));

  const velocity = pikachu.velocity - GRAVITY * dt;
  const hop = pikachu.hop + velocity * dt;
  const lands = hop <= 0;

  const inAir: PikachuState = {
    ...pikachu,
    rotation,
    spinRate: rate,
    spinDirection: direction,
    spinAccumulation: lands ? 0 : accumulation - completed * TAU,
    flips: [...pikachu.flips, ...flips],
    hop: lands ? 0 : hop,
    velocity: lands ? 0 : velocity,
    airborne: !lands,
  };

  if (lands) {
    return landPikachu({ ...game, pikachu: inAir }, random);
  }

  return { state: { ...game, pikachu: inAir }, events };
};

/** Steps Pikachu through wipeout, airborne, and surfing sub-states. */
const stepPikachu = (game: GameState, input: InputState, dt: number, random: () => number): StepResult => {
  const { pikachu } = game;

  if (pikachu.wipeout > 0) {
    return { state: { ...game, pikachu: { ...pikachu, wipeout: Math.max(0, pikachu.wipeout - dt) } }, events: [] };
  }

  return pikachu.airborne ? stepAirborne(game, input, dt, random) : stepSurfing(game, random);
};

export { createPikachu, stepPikachu };
