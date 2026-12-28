/**
 * The musical data for the beach synthesizer: MIDI note names, the looping
 * melody and bass patterns, and every tuned parameter the sound effects use.
 */

/** The waveform a tone plays with. */
type ToneShape = 'square' | 'triangle' | 'sawtooth' | 'sine';

/** One pattern step: a MIDI note and its length in beats; a note of 0 rests. */
type PatternStep = Readonly<[number, number]>;

/** One scheduled tone. Durations and delays are in seconds. */
interface Tone {
  readonly hertz: number;
  readonly seconds: number;
  readonly shape: ToneShape;
  readonly volume: number;
  readonly delay?: number;
}

/** MIDI pitch names for the notes the jingles use. */
const NOTE_C3: number = 48;
const NOTE_E3: number = 52;
const NOTE_F3: number = 53;
const NOTE_G3: number = 55;
const NOTE_C4: number = 60;
const NOTE_E4: number = 64;
const NOTE_G4: number = 67;
const NOTE_C5: number = 72;
const NOTE_D5: number = 74;
const NOTE_E5: number = 76;
const NOTE_F5: number = 77;
const NOTE_G5: number = 79;
const NOTE_A5: number = 81;
const NOTE_C6: number = 84;

/** Silence in the melody pattern. */
const NOTE_REST: number = 0;

/** Note lengths in beats. */
const SIXTEENTH_BEATS: number = 0.25;
const EIGHTH_BEATS: number = 0.5;
const DOTTED_EIGHTH_BEATS: number = 0.75;
const QUARTER_BEATS: number = 1;
const DOTTED_QUARTER_BEATS: number = 1.5;
const HALF_NOTE_BEATS: number = 2;

/** The melody and bass both run nine beats, so they stay in phase. */
const MELODY: readonly PatternStep[] = [
  [NOTE_C5, EIGHTH_BEATS],
  [NOTE_E5, EIGHTH_BEATS],
  [NOTE_G5, EIGHTH_BEATS],
  [NOTE_E5, EIGHTH_BEATS],
  [NOTE_A5, DOTTED_EIGHTH_BEATS],
  [NOTE_G5, SIXTEENTH_BEATS],
  [NOTE_E5, EIGHTH_BEATS],
  [NOTE_C5, EIGHTH_BEATS],
  [NOTE_D5, EIGHTH_BEATS],
  [NOTE_F5, EIGHTH_BEATS],
  [NOTE_A5, EIGHTH_BEATS],
  [NOTE_F5, EIGHTH_BEATS],
  [NOTE_G5, DOTTED_EIGHTH_BEATS],
  [NOTE_E5, SIXTEENTH_BEATS],
  [NOTE_C5, DOTTED_QUARTER_BEATS],
  [NOTE_REST, EIGHTH_BEATS],
];

const BASS: readonly PatternStep[] = [
  [NOTE_C3, QUARTER_BEATS],
  [NOTE_E3, QUARTER_BEATS],
  [NOTE_F3, QUARTER_BEATS],
  [NOTE_G3, QUARTER_BEATS],
  [NOTE_C3, QUARTER_BEATS],
  [NOTE_E3, QUARTER_BEATS],
  [NOTE_G3, QUARTER_BEATS],
  [NOTE_G3, HALF_NOTE_BEATS],
];

/** The beach groove loops at 132 beats per minute. */
const BEATS_PER_MINUTE: number = 132;
const SECONDS_PER_MINUTE: number = 60;
const BEAT_SECONDS: number = SECONDS_PER_MINUTE / BEATS_PER_MINUTE;

/** Concert pitch: A4 is 440 hertz and MIDI note 69. */
const TUNING_A4_HERTZ: number = 440;
const TUNING_A4_MIDI: number = 69;

/** An octave spans twelve semitones and doubles the frequency. */
const SEMITONES_PER_OCTAVE: number = 12;
const OCTAVE_RATIO: number = 2;

/** Master level, mute fade, and per-voice gates that keep the mix clean. */
const MASTER_VOLUME: number = 0.5;
const MUTE_RAMP_SECONDS: number = 0.02;
const MELODY_GATE: number = 0.9;
const BASS_GATE: number = 0.8;
const MELODY_VOLUME: number = 0.07;
const BASS_VOLUME: number = 0.1;

/** The next loop is queued slightly before the current one ends. */
const LOOP_FLOOR_MILLISECONDS: number = 50;
const LOOP_MARGIN_SECONDS: number = 0.2;
const MILLISECONDS_PER_SECOND: number = 1000;

/** Notes fade out to this level, plus a short tail before stopping. */
const TONE_FLOOR: number = 0.001;
const TONE_TAIL_SECONDS: number = 0.02;

/** Filtered noise burst for eating the water. */
const WIPEOUT_DURATION_SECONDS: number = 0.35;
const WIPEOUT_FILTER_HERTZ: number = 900;
const WIPEOUT_VOLUME: number = 0.5;
const NOISE_SPREAD: number = 2;

/** Radness thresholds that pick the landing arpeggio. */
const FULL_LANDING_POINTS: number = 150;
const SMALL_LANDING_POINTS: number = 50;

const FULL_LANDING_ARPEGGIO: readonly number[] = [NOTE_C5, NOTE_E5, NOTE_G5, NOTE_C6];
const SMALL_LANDING_ARPEGGIO: readonly number[] = [NOTE_C5, NOTE_E5, NOTE_G5];
const TINY_LANDING_ARPEGGIO: readonly number[] = [NOTE_E5, NOTE_G5];

/** Note spacing within each arpeggio or fanfare. */
const LAND_ARPEGGIO_STEP: number = 0.07;
const GAMEOVER_STEP: number = 0.16;
const VICTORY_STEP: number = 0.09;

/** Parameters for the short sound effects. */
const FLIP_LOW_HERTZ: number = 880;
const FLIP_LOW_SECONDS: number = 0.06;
const FLIP_LOW_VOLUME: number = 0.25;
const FLIP_HIGH_HERTZ: number = 1320;
const FLIP_HIGH_SECONDS: number = 0.09;
const FLIP_HIGH_VOLUME: number = 0.22;
const FLIP_BLIP_GAP_SECONDS: number = 0.06;
const LAND_TONE_SECONDS: number = 0.08;
const LAND_TONE_VOLUME: number = 0.2;
const GAMEOVER_TONE_SECONDS: number = 0.18;
const GAMEOVER_TONE_VOLUME: number = 0.22;
const VICTORY_TONE_SECONDS: number = 0.12;
const VICTORY_TONE_VOLUME: number = 0.22;
const SELECT_HERTZ: number = 660;
const SELECT_SECONDS: number = 0.04;
const SELECT_VOLUME: number = 0.15;

/** MIDI note to frequency in hertz. */
const frequency = (midi: number): number =>
  TUNING_A4_HERTZ * OCTAVE_RATIO ** ((midi - TUNING_A4_MIDI) / SEMITONES_PER_OCTAVE);

/** Picks the landing arpeggio for a landing's radness. */
const landingArpeggio = (points: number): readonly number[] => {
  if (points >= FULL_LANDING_POINTS) {
    return FULL_LANDING_ARPEGGIO;
  }
  if (points >= SMALL_LANDING_POINTS) {
    return SMALL_LANDING_ARPEGGIO;
  }
  return TINY_LANDING_ARPEGGIO;
};

export {
  BASS,
  BASS_GATE,
  BASS_VOLUME,
  BEAT_SECONDS,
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
  LOOP_FLOOR_MILLISECONDS,
  LOOP_MARGIN_SECONDS,
  MASTER_VOLUME,
  MELODY,
  MELODY_GATE,
  MELODY_VOLUME,
  MILLISECONDS_PER_SECOND,
  MUTE_RAMP_SECONDS,
  NOISE_SPREAD,
  NOTE_C3,
  NOTE_C4,
  NOTE_C5,
  NOTE_E4,
  NOTE_E5,
  NOTE_G3,
  NOTE_G4,
  NOTE_G5,
  NOTE_REST,
  type PatternStep,
  SELECT_HERTZ,
  SELECT_SECONDS,
  SELECT_VOLUME,
  type Tone,
  TONE_FLOOR,
  TONE_TAIL_SECONDS,
  type ToneShape,
  VICTORY_STEP,
  VICTORY_TONE_SECONDS,
  VICTORY_TONE_VOLUME,
  WIPEOUT_DURATION_SECONDS,
  WIPEOUT_FILTER_HERTZ,
  WIPEOUT_VOLUME,
};
