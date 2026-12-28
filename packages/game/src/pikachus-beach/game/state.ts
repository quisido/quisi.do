/**
 * The Pikachu's Beach simulation: a pure state machine stepped at a fixed
 * timestep. It owns no DOM and no timers, so unit tests can drive it directly.
 *
 * Nothing is ever mutated: `step` returns the next `GameState` along with the
 * events the shell should turn into sound.
 *
 * @see https://bulbapedia.bulbagarden.net/wiki/Pikachu%27s_Beach
 */

import { BASE_SCROLL_SPEED, RUN_LENGTH, START_HP, TICKS_PER_SECOND } from './constants.js';
import { createClouds, stepEffects } from './effects.js';
import { createPikachu, stepPikachu } from './pikachu.js';
import type { GameState, InputState, StepResult } from './types.js';
import { spawnWave, updateWaves } from './waves.js';

/** How long the "refused" screen lingers before returning to the title. */
const REFUSED_SECONDS: number = 2.4;

/** Wave spawn pacing, in seconds. */
const INITIAL_SPAWN_DELAY: number = 1;
const FIRST_SPAWN_DELAY: number = 0.8;
const SPAWN_INTERVAL_BASE: number = 0.9;
const SPAWN_INTERVAL_RANGE: number = 1.1;

/** One tick of a live run: drain hp, advance the world, spawn, and step Pikachu. */
const stepPlaying = (game: GameState, input: InputState, dt: number, random: () => number): StepResult => {
  const drained = stepEffects(game, dt);

  const hp = drained.hp - dt * TICKS_PER_SECOND;
  if (hp <= 0) {
    return { state: { ...drained, hp: 0, phase: 'gameover' }, events: [{ type: 'gameover' }] };
  }

  const distance = drained.distance + drained.scrollSpeed * dt;
  if (distance >= RUN_LENGTH) {
    return {
      state: {
        ...drained,
        hp,
        distance: RUN_LENGTH,
        phase: 'victory',
        cleared: true,
        finalScore: drained.radness + Math.round(hp),
      },
      events: [{ type: 'victory' }],
    };
  }

  const spawnTimer = drained.spawnTimer - dt;
  const spawns = spawnTimer <= 0;

  const waved: GameState = {
    ...drained,
    hp,
    distance,
    speckleOffset: drained.speckleOffset + drained.scrollSpeed * dt,
    spawnTimer: spawns ? SPAWN_INTERVAL_BASE + random() * SPAWN_INTERVAL_RANGE : spawnTimer,
    waves: spawns ? [...drained.waves, spawnWave(random)] : drained.waves,
  };

  const advanced: GameState = { ...waved, waves: updateWaves(waved.waves, dt) };

  return stepPikachu(advanced, input, dt, random);
};

/** Creates the title-screen state, carrying the persisted high score. */
const createGame = (hiScore: number): GameState => ({
  phase: 'title',
  hp: START_HP,
  radness: 0,
  distance: 0,
  scrollSpeed: BASE_SCROLL_SPEED,
  phaseTime: 0,
  pikachu: createPikachu(),
  waves: [],
  clouds: createClouds(),
  popups: [],
  particles: [],
  spawnTimer: INITIAL_SPAWN_DELAY,
  speckleOffset: 0,
  finalScore: 0,
  hiScore,
  cleared: false,
});

/** Resets the run and switches to the playing phase. */
const startRun = (game: GameState): GameState => ({
  ...game,
  phase: 'playing',
  hp: START_HP,
  radness: 0,
  distance: 0,
  scrollSpeed: BASE_SCROLL_SPEED,
  phaseTime: 0,
  pikachu: createPikachu(),
  waves: [],
  popups: [],
  particles: [],
  spawnTimer: FIRST_SPAWN_DELAY,
  finalScore: 0,
  cleared: false,
});

/** Leaves the run and returns to the title screen. */
const quitToTitle = (game: GameState): GameState => ({ ...game, phase: 'title', phaseTime: 0 });

/**
 * Advances the simulation by `dt` seconds. `random` is injectable so tests
 * stay deterministic.
 */
const step = (game: GameState, input: InputState, dt: number, random: () => number = Math.random): StepResult => {
  const timed: GameState = { ...game, phaseTime: game.phaseTime + dt };

  if (timed.phase === 'refused') {
    const expired = timed.phaseTime > REFUSED_SECONDS;
    return { state: expired ? quitToTitle(timed) : timed, events: [] };
  }

  if (timed.phase !== 'playing') {
    return { state: timed, events: [] };
  }

  return stepPlaying(timed, input, dt, random);
};

export { createGame, quitToTitle, startRun, step };
