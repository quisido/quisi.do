/**
 * A very small WebAudio synthesizer: chiptune flavoured sound effects plus an
 * optional looping beach melody. The context is created lazily on the first
 * user gesture so browser autoplay policies are respected.
 */

import type { PatternStep, Tone, ToneShape } from './audio-data.js';
import {
  BASS,
  BASS_GATE,
  BASS_VOLUME,
  BEAT_SECONDS,
  frequency,
  LOOP_FLOOR_MILLISECONDS,
  LOOP_MARGIN_SECONDS,
  MASTER_VOLUME,
  MELODY,
  MELODY_GATE,
  MELODY_VOLUME,
  MILLISECONDS_PER_SECOND,
  MUTE_RAMP_SECONDS,
  NOISE_SPREAD,
  NOTE_REST,
  TONE_FLOOR,
  TONE_TAIL_SECONDS,
  WIPEOUT_DURATION_SECONDS,
  WIPEOUT_FILTER_HERTZ,
  WIPEOUT_VOLUME,
} from './audio-data.js';
import { playFlip, playGameOver, playLand, playSelect, playVictory } from './audio-jingles.js';

/**
 * The engine's state: WebAudio nodes and timers are mutable platform objects
 * that cannot be frozen, so they live in one session record.
 */
interface AudioSession {
  readonly context: Readonly<AudioContext> | null;
  readonly master: Readonly<GainNode> | null;
  readonly muted: boolean;
  readonly melodyTimer: ReturnType<typeof setTimeout> | null;
  readonly disposed: boolean;
  readonly musicPlaying: boolean;
}

/** The synthesizer's public surface. */
interface BeachAudio {
  readonly unlock: () => void;
  readonly toggleMuted: () => boolean;
  readonly startMusic: () => void;
  readonly stopMusic: () => void;
  readonly dispose: () => void;
  readonly flip: () => void;
  readonly land: (points: number) => void;
  readonly wipeout: () => void;
  readonly gameOver: () => void;
  readonly victory: () => void;
  readonly select: () => void;
}

/**
 * WebAudio state is inherently mutable, so every write funnels through
 * `Reflect.set`, invoking the very same property setters a plain assignment
 * would.
 */
const setSession = (session: Readonly<AudioSession>, key: keyof AudioSession, value: unknown): void => {
  Reflect.set(session, key, value);
};

/** Builds the synthesizer. Call `unlock` from a user gesture to start audio. */
const createBeachAudio = (): BeachAudio => {
  const session: Readonly<AudioSession> = {
    context: null,
    master: null,
    muted: false,
    melodyTimer: null,
    disposed: false,
    musicPlaying: false,
  };

  const tone = (spec: Tone): void => {
    const { context, master, disposed } = session;

    if (context === null || master === null || disposed) {
      return;
    }

    const start = context.currentTime + (spec.delay ?? 0);
    const oscillator: Readonly<OscillatorNode> = context.createOscillator();
    Reflect.set(oscillator, 'type', spec.shape);
    oscillator.frequency.setValueAtTime(spec.hertz, start);

    const gain: Readonly<GainNode> = context.createGain();
    gain.gain.setValueAtTime(spec.volume, start);
    gain.gain.exponentialRampToValueAtTime(TONE_FLOOR, start + spec.seconds);

    oscillator.connect(gain).connect(master);
    oscillator.start(start);
    oscillator.stop(start + spec.seconds + TONE_TAIL_SECONDS);
  };

  /** Plays one pattern and returns its total length in beats. */
  const schedulePattern = (pattern: readonly PatternStep[], shape: ToneShape, gate: number, volume: number): number =>
    pattern.reduce((beat: number, step: PatternStep): number => {
      const [note, beats] = step;

      if (note !== NOTE_REST) {
        tone({ hertz: frequency(note), seconds: beats * BEAT_SECONDS * gate, shape, volume });
      }

      return beat + beats;
    }, 0);

  /**
   * Schedules one full loop of melody and bass relative to now, then queues
   * the next loop just before this one ends so the groove never gaps.
   */
  const scheduleLoop = (): void => {
    const { context } = session;

    if (!session.musicPlaying || session.disposed || context === null) {
      return;
    }

    const totalBeats = schedulePattern(MELODY, 'square', MELODY_GATE, MELODY_VOLUME);
    schedulePattern(BASS, 'triangle', BASS_GATE, BASS_VOLUME);

    const loopSeconds = totalBeats * BEAT_SECONDS;
    const waitMilliseconds = Math.max(
      LOOP_FLOOR_MILLISECONDS,
      (loopSeconds - LOOP_MARGIN_SECONDS) * MILLISECONDS_PER_SECOND,
    );

    setSession(session, 'melodyTimer', setTimeout(scheduleLoop, waitMilliseconds));
  };

  /** Creates or resumes the audio context. Call from a user gesture. */
  const unlock = (): void => {
    if (session.disposed) {
      return;
    }

    if (session.context === null) {
      const context: Readonly<AudioContext> = new AudioContext();
      const master: Readonly<GainNode> = context.createGain();
      master.gain.setValueAtTime(session.muted ? 0 : MASTER_VOLUME, context.currentTime);
      master.connect(context.destination);
      setSession(session, 'context', context);
      setSession(session, 'master', master);
    }

    const { context } = session;
    if (context?.state === 'suspended') {
      void context.resume();
    }
  };

  /** Toggles muting; returns the new muted state. */
  const toggleMuted = (): boolean => {
    const muted = !session.muted;
    setSession(session, 'muted', muted);

    const { context, master } = session;
    if (context !== null && master !== null) {
      master.gain.setTargetAtTime(muted ? 0 : MASTER_VOLUME, context.currentTime, MUTE_RAMP_SECONDS);
    }

    return muted;
  };

  const startMusic = (): void => {
    if (session.musicPlaying) {
      return;
    }
    setSession(session, 'musicPlaying', true);
    scheduleLoop();
  };

  const stopMusic = (): void => {
    setSession(session, 'musicPlaying', false);

    const { melodyTimer: timer } = session;
    if (timer !== null) {
      clearTimeout(timer);
      setSession(session, 'melodyTimer', null);
    }
  };

  const dispose = (): void => {
    setSession(session, 'disposed', true);
    stopMusic();

    const { context } = session;
    if (context !== null) {
      void context.close();
      setSession(session, 'context', null);
      setSession(session, 'master', null);
    }
  };

  const flip = (): void => {
    playFlip(tone);
  };

  const land = (points: number): void => {
    playLand(tone, points);
  };

  const wipeout = (): void => {
    const { context, master, disposed } = session;

    if (context === null || master === null || disposed) {
      return;
    }

    const sampleCount = Math.floor(context.sampleRate * WIPEOUT_DURATION_SECONDS);
    const samples: Readonly<Float32Array> = new Float32Array(
      Array.from(
        { length: sampleCount },
        (_value: unknown, index: number): number => (Math.random() * NOISE_SPREAD - 1) * (1 - index / sampleCount),
      ),
    );

    const buffer: Readonly<AudioBuffer> = context.createBuffer(1, sampleCount, context.sampleRate);
    buffer.getChannelData(0).set(samples);

    const source: Readonly<AudioBufferSourceNode> = context.createBufferSource();
    Reflect.set(source, 'buffer', buffer);

    const filter: Readonly<BiquadFilterNode> = context.createBiquadFilter();
    Reflect.set(filter, 'type', 'lowpass');
    filter.frequency.setValueAtTime(WIPEOUT_FILTER_HERTZ, context.currentTime);

    const gain: Readonly<GainNode> = context.createGain();
    gain.gain.setValueAtTime(WIPEOUT_VOLUME, context.currentTime);

    source.connect(filter).connect(gain).connect(master);
    source.start();
  };

  const gameOver = (): void => {
    playGameOver(tone);
  };

  const victory = (): void => {
    playVictory(tone);
  };

  const select = (): void => {
    playSelect(tone);
  };

  return { dispose, flip, gameOver, land, select, startMusic, stopMusic, toggleMuted, unlock, victory, wipeout };
};

export { type BeachAudio, createBeachAudio };
