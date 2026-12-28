/**
 * The radness scoring table from Pikachu's Beach.
 *
 * @see https://bulbapedia.bulbagarden.net/wiki/Pikachu%27s_Beach
 */

import type { FlipDirection } from './types.js';

/** Points for a single flip landed cleanly. */
const SINGLE_FLIP_POINTS: number = 50;

const SAME_DOUBLE_POINTS: number = 150;
const OPPOSITE_DOUBLE_POINTS: number = 180;
const SAME_TRIPLE_POINTS: number = 350;
const MIXED_TRIPLE_POINTS: number = 500;

/** Bonus per rotation beyond three, so greedy spinners are not punished. */
const EXTRA_FLIP_POINTS: number = 150;

const DOUBLE_FLIP_COUNT: number = 2;
const TRIPLE_FLIP_COUNT: number = 3;

/** Points awarded for landing a run of flips safely. */
const flipPoints = (flips: readonly FlipDirection[]): number => {
  const count = flips.length;

  if (count === 0) {
    return 0;
  }

  const sameDirection = flips.every((flip): boolean => flip === flips[0]);

  if (count === 1) {
    return SINGLE_FLIP_POINTS;
  }

  if (count === DOUBLE_FLIP_COUNT) {
    return sameDirection ? SAME_DOUBLE_POINTS : OPPOSITE_DOUBLE_POINTS;
  }

  if (count === TRIPLE_FLIP_COUNT) {
    return sameDirection ? SAME_TRIPLE_POINTS : MIXED_TRIPLE_POINTS;
  }

  // The original caps scoring at three flips; extra rotations keep paying a smaller bonus.
  return MIXED_TRIPLE_POINTS + EXTRA_FLIP_POINTS * (count - TRIPLE_FLIP_COUNT);
};

/** Short label shown in the landing popup. */
const flipLabel = (flips: readonly FlipDirection[]): string => {
  const count = flips.length;

  if (count === 0) {
    return 'RAD!';
  }

  return `${count} FLIP${count === 1 ? '' : 'S'}`;
};

export { flipLabel, flipPoints };
