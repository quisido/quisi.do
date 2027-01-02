/**
 * Rolling wave crests.
 *
 * Swells spawn off the right edge and travel left, rolling in from the front
 * the way Pikachu surfs toward the shore. Every crest has a variable height:
 * its leading face lifts Pikachu as it flows under him, and the crest throws
 * him into the air once it has passed his lane.
 */

import { SCREEN_WIDTH, SMALL_WAVE_HEIGHT, SMALL_WAVE_WIDTH, WAVE_HEIGHTS, WAVE_WIDTHS } from './constants.js';
import type { Wave } from './types.js';

/** Wave size indexes, matching the tuples in `constants.ts`. */
const SMALL_WAVE_SIZE: number = 0;
const MEDIUM_WAVE_SIZE: number = 1;
const LARGE_WAVE_SIZE: number = 2;

/** Roll thresholds: half the swells are small, a quarter of the rest each. */
const SMALL_ROLL: number = 0.5;
const MEDIUM_ROLL: number = 0.75;

/** Crests spawn this far off the right edge, in pixels. */
const SPAWN_MARGIN: number = 30;

/** Screen space speed: the swell rolls left, toward Pikachu. */
const WAVE_SPEED_BASE: number = 18;
const WAVE_SPEED_RANGE: number = 26;

/** Each crest varies between these fractions of its size's base height. */
const HEIGHT_VARIATION_BASE: number = 0.75;
const HEIGHT_VARIATION_RANGE: number = 0.5;

/** Chooses a wave size: half small, a quarter medium, a quarter large. */
const pickWaveSize = (random: () => number): number => {
  const roll = random();

  if (roll < SMALL_ROLL) {
    return SMALL_WAVE_SIZE;
  }
  if (roll < MEDIUM_ROLL) {
    return MEDIUM_WAVE_SIZE;
  }
  return LARGE_WAVE_SIZE;
};

/** Creates one crest entering from the right edge, ahead of Pikachu. */
const spawnWave = (random: () => number): Wave => {
  const size = pickWaveSize(random);
  const width = WAVE_WIDTHS.at(size) ?? SMALL_WAVE_WIDTH;
  const base = WAVE_HEIGHTS.at(size) ?? SMALL_WAVE_HEIGHT;
  const height = base * (HEIGHT_VARIATION_BASE + random() * HEIGHT_VARIATION_RANGE);
  const jitter: readonly number[] = Array.from({ length: width }, (): number => random());

  return {
    x: SCREEN_WIDTH + SPAWN_MARGIN,
    previousX: SCREEN_WIDTH + SPAWN_MARGIN,
    width,
    size,
    height,
    speed: -(WAVE_SPEED_BASE + random() * WAVE_SPEED_RANGE),
    jitter,
  };
};

/** Advances every crest leftward and drops the ones that have left the screen. */
const updateWaves = (waves: readonly Wave[], dt: number): readonly Wave[] =>
  waves
    .map((wave): Wave => ({ ...wave, previousX: wave.x, x: wave.x + wave.speed * dt }))
    .filter((wave): boolean => wave.x + wave.width >= 0);

/** Scales the cosine ramp between its flat-water end (0) and the crest (1). */
const COSINE_RAMP_SCALE: number = 0.5;

/**
 * Water surface height at `x` beneath a swell's leading face, in pixels.
 * The face ramps from flat water up to the crest along a cosine curve, so a
 * Pikachu riding the swell rises smoothly as the crest closes in on him.
 */
const waveSurfaceAt = (wave: Wave, x: number): number => {
  const offset = wave.x - x;
  const ramp = Math.min(1, Math.max(0, offset / wave.width));
  const cosine = Math.cos(Math.PI * ramp);

  return wave.height * COSINE_RAMP_SCALE * (1 + cosine);
};

export { pickWaveSize, spawnWave, updateWaves, waveSurfaceAt };
