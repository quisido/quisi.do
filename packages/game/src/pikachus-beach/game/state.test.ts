import { describe, expect, it } from 'vitest';
import { PIKACHU_X, RUN_LENGTH, SAFE_LANDING_BONUS, START_HP, TICKS_PER_SECOND } from './constants.js';
import { createGame, startRun, step } from './state.js';
import type { GameEvent, GameState, InputState, Wave } from './types.js';

/** One fixed-timestep frame, matching the shell's 60 Hz simulation. */
const DT: number = 1 / 60;

const NO_INPUT: InputState = { left: false, right: false };

/** A "random" source that never spawns small waves and barely spawns at all. */
const CALM_RANDOM: () => number = (): number => 0.99;

/** Runs calm ticks, threading state and collecting every event, purely. */
const runFrames = (
  initial: GameState,
  frames: number,
  input: InputState = NO_INPUT,
): Readonly<{ state: GameState; events: readonly GameEvent[] }> => {
  const tick = (game: GameState, remaining: number): Readonly<{ state: GameState; events: readonly GameEvent[] }> => {
    if (remaining <= 0) {
      return { state: game, events: [] };
    }

    const result = step(game, input, DT, CALM_RANDOM);
    const nested = tick(result.state, remaining - 1);

    return { state: nested.state, events: [...result.events, ...nested.events] };
  };

  return tick(initial, frames);
};

/** A medium crest sweeping leftward, straight through Pikachu's lane. */
const crest = (size: number): Wave => ({
  x: PIKACHU_X + 0.5,
  previousX: PIKACHU_X + 0.5,
  width: 12,
  size,
  height: 16,
  speed: -60,
  jitter: [],
});

describe(createGame, () => {
  it('opens on the title screen with a full endurance bar', () => {
    const game = createGame(1234);

    expect(game.phase).toBe('title');
    expect(game.hp).toBe(START_HP);
    expect(game.hiScore).toBe(1234);
  });
});

describe(step, () => {
  it('drains endurance one point per frame while playing', () => {
    const { state } = runFrames(startRun(createGame(0)), TICKS_PER_SECOND);

    expect(state.hp).toBeCloseTo(START_HP - TICKS_PER_SECOND, 5);
    expect(state.phase).toBe('playing');
  });

  it('launches Pikachu when a crest crosses his lane', () => {
    const start: GameState = { ...startRun(createGame(0)), spawnTimer: 100, waves: [crest(1)] };
    const { state } = runFrames(start, 1);

    expect(state.pikachu.airborne).toBe(true);
  });

  it('lifts Pikachu as a swell approaches from the front', () => {
    const swell: Wave = {
      x: PIKACHU_X + 6,
      previousX: PIKACHU_X + 6,
      width: 12,
      size: 1,
      height: 20,
      speed: -10,
      jitter: [],
    };
    const start: GameState = { ...startRun(createGame(0)), spawnTimer: 100, waves: [swell] };
    const { state } = runFrames(start, 3);

    expect(state.pikachu.airborne).toBe(false);
    expect(state.pikachu.hop).toBeGreaterThan(0);
  });

  it('pays a radness bonus for sticking a plain landing', () => {
    const start: GameState = { ...startRun(createGame(0)), spawnTimer: 100, waves: [crest(0)] };
    const { state, events } = runFrames(start, 60);
    const landing = events.find((event) => event.type === 'land');

    expect(landing).toBeDefined();
    expect(state.radness).toBe(SAFE_LANDING_BONUS);
  });

  it('wipes out when landing while still spinning fast', () => {
    const start: GameState = { ...startRun(createGame(0)), spawnTimer: 100, waves: [crest(0)] };
    const held: InputState = { left: false, right: true };
    const { state, events } = runFrames(start, 60, held);

    expect(events.some((event) => event.type === 'wipeout')).toBe(true);
    expect(state.pikachu.wipeout).toBeGreaterThan(0);
    expect(state.hp).toBeLessThanOrEqual(START_HP - 400);
  });

  it('finishes the run in victory once the shore is reached', () => {
    const start: GameState = { ...startRun(createGame(0)), distance: RUN_LENGTH - 1 };
    const { state, events } = runFrames(start, 10);

    expect(state.phase).toBe('victory');
    expect(state.cleared).toBe(true);
    expect(events.some((event) => event.type === 'victory')).toBe(true);
    expect(state.finalScore).toBe(state.radness + Math.round(state.hp));
  });

  it('ends the run when endurance runs out', () => {
    const start: GameState = { ...startRun(createGame(0)), hp: 0.01 };
    const { state, events } = runFrames(start, 1);

    expect(state.phase).toBe('gameover');
    expect(events.some((event) => event.type === 'gameover')).toBe(true);
  });
});
