import { describe, expect, it } from 'vitest';
import { PIKACHU_X, SCREEN_WIDTH } from './constants.js';
import type { Wave } from './types.js';
import { spawnWave, updateWaves } from './waves.js';

/** One fixed-timestep frame, matching the shell's 60 Hz simulation. */
const DT: number = 1 / 60;

/** A crest already out in the sea, rolling left. */
const crest = (overrides: Partial<Wave> = {}): Wave => ({
  x: 60,
  previousX: 60,
  width: 12,
  size: 0,
  height: 10,
  speed: -20,
  jitter: [],
  ...overrides,
});

describe(spawnWave, () => {
  it('rolls in from the right edge, ahead of Pikachu', () => {
    const wave = spawnWave(() => 0.99);

    expect(wave.x).toBeGreaterThan(SCREEN_WIDTH);
    expect(wave.x).toBeGreaterThan(PIKACHU_X);
    expect(wave.speed).toBeLessThan(0);
  });

  it('varies crest heights from wave to wave', () => {
    const low = spawnWave(() => 0.1);
    const high = spawnWave(() => 0.4);

    expect(low.size).toBe(high.size);
    expect(low.height).toBeLessThan(high.height);
  });
});

describe(updateWaves, () => {
  it('advances crests leftward and drops the ones past the left edge', () => {
    const waves = [crest({ x: -20 }), crest({ x: 60 })];

    const updated = updateWaves(waves, DT);

    expect(updated).toHaveLength(1);
    expect(updated[0]?.x).toBeCloseTo(60 - 20 * DT, 5);
  });
});
