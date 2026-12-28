/**
 * The short jingles the synthesizer plays: pure note sequences driven by the
 * tuned constants in `audio-data.ts`, played through a tone function the
 * engine supplies.
 */

import type { Tone } from './audio-data.js';
import {
  FLIP_BLIP_GAP_SECONDS,
  FLIP_HIGH_HERTZ,
  FLIP_HIGH_SECONDS,
  FLIP_HIGH_VOLUME,
  FLIP_LOW_HERTZ,
  FLIP_LOW_SECONDS,
  FLIP_LOW_VOLUME,
  frequency,
  GAMEOVER_STEP,
  GAMEOVER_TONE_SECONDS,
  GAMEOVER_TONE_VOLUME,
  LAND_ARPEGGIO_STEP,
  LAND_TONE_SECONDS,
  LAND_TONE_VOLUME,
  landingArpeggio,
  NOTE_C3,
  NOTE_C4,
  NOTE_C5,
  NOTE_E4,
  NOTE_E5,
  NOTE_G3,
  NOTE_G4,
  NOTE_G5,
  SELECT_HERTZ,
  SELECT_SECONDS,
  SELECT_VOLUME,
  VICTORY_STEP,
  VICTORY_TONE_SECONDS,
  VICTORY_TONE_VOLUME,
} from './audio-data.js';

/** Plays a single tone; the synthesizer supplies the implementation. */
type TonePlayer = (spec: Tone) => void;

/** Two rising blips for each completed flip, like the original chime. */
const playFlip = (play: TonePlayer): void => {
  play({ hertz: FLIP_LOW_HERTZ, seconds: FLIP_LOW_SECONDS, shape: 'square', volume: FLIP_LOW_VOLUME });
  play({
    hertz: FLIP_HIGH_HERTZ,
    seconds: FLIP_HIGH_SECONDS,
    shape: 'square',
    volume: FLIP_HIGH_VOLUME,
    delay: FLIP_BLIP_GAP_SECONDS,
  });
};

/** Bright arpeggio when a run of flips sticks the landing. */
const playLand = (play: TonePlayer, points: number): void => {
  landingArpeggio(points).forEach((note: number, index: number): void => {
    play({
      hertz: frequency(note),
      seconds: LAND_TONE_SECONDS,
      shape: 'square',
      volume: LAND_TONE_VOLUME,
      delay: index * LAND_ARPEGGIO_STEP,
    });
  });
};

/** Descending sawtooth run for when Pikachu runs out of HP. */
const playGameOver = (play: TonePlayer): void => {
  [NOTE_E4, NOTE_C4, NOTE_G3, NOTE_C3].forEach((note: number, index: number): void => {
    play({
      hertz: frequency(note),
      seconds: GAMEOVER_TONE_SECONDS,
      shape: 'sawtooth',
      volume: GAMEOVER_TONE_VOLUME,
      delay: index * GAMEOVER_STEP,
    });
  });
};

/** Rising fanfare for reaching the goal. */
const playVictory = (play: TonePlayer): void => {
  [NOTE_C4, NOTE_E4, NOTE_G4, NOTE_C5, NOTE_E5, NOTE_G5].forEach((note: number, index: number): void => {
    play({
      hertz: frequency(note),
      seconds: VICTORY_TONE_SECONDS,
      shape: 'square',
      volume: VICTORY_TONE_VOLUME,
      delay: index * VICTORY_STEP,
    });
  });
};

/** Single blip for menu selection. */
const playSelect = (play: TonePlayer): void => {
  play({ hertz: SELECT_HERTZ, seconds: SELECT_SECONDS, shape: 'square', volume: SELECT_VOLUME });
};

export { playFlip, playGameOver, playLand, playSelect, playVictory };
