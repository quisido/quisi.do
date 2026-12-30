/**
 * React shell around the Pikachu's Beach simulation: owns the canvas, the
 * fixed-timestep loop, sprite loading, audio, and the menu state machine.
 *
 * The simulation itself is pure (`state.ts`), so the shell keeps the current
 * `GameState` in a session record and replaces it wholesale every tick. All
 * writes funnel through `setSession`, the same pattern `audio.ts` uses.
 */

import type { ReactElement, RefObject } from 'react';
import { useEffect, useRef } from 'react';
import { createBeachAudio } from './audio.js';
import { NO_BOX, SCREEN_HEIGHT, SCREEN_WIDTH, TICKS_PER_SECOND, YES_BOX } from './constants.js';
import type { PressAction } from './input.js';
import { createInput } from './input.js';
import { renderGame } from './render.js';
import type { SpriteSheet } from './sprites.js';
import { loadSprites } from './sprites.js';
import { createGame, quitToTitle, startRun, step } from './state.js';
import type { GameEvent, GameState } from './types.js';

/** Storage key for the persisted high score. */
const HI_SCORE_KEY: string = 'pikachus-beach-hi-score';

/** Fixed simulation timestep in seconds: 60 physics ticks per second. */
const FIXED_DT: number = 1 / TICKS_PER_SECOND;

/** Upper bound on catch-up time so a throttled tab does not explode. */
const MAX_CATCHUP_SECONDS: number = 0.25;

/** Milliseconds per second, for converting rAF timestamps. */
const MS_PER_SECOND: number = 1000;

/** The shell's mutable state, replaced field by field via `setSession`. */
interface ShellSession {
  readonly game: GameState;
  readonly sprites: SpriteSheet | null;
  readonly frame: number;
  readonly last: number;
  readonly accumulator: number;
}

/**
 * Web-style state is inherently mutable, so every write funnels through
 * `Reflect.set`, invoking the very same property setters assignment would.
 */
const setSession = (session: Readonly<ShellSession>, key: keyof ShellSession, value: unknown): void => {
  Reflect.set(session, key, value);
};

/** Reads the persisted high score; missing or corrupt values mean zero. */
const readHiScore = (): number => {
  try {
    return Number(window.localStorage.getItem(HI_SCORE_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
};

/** Persists the high score; private browsing modes simply do not store it. */
const writeHiScore = (score: number): void => {
  try {
    window.localStorage.setItem(HI_SCORE_KEY, String(score));
  } catch {
    // Nothing to do: the score is only a convenience between sessions.
  }
};

/** True when the tap landed inside the given [x, y, width, height] box. */
const inBox = (
  point: readonly [number, number],
  [boxX, boxY, boxWidth, boxHeight]: readonly [number, number, number, number],
): boolean => {
  const [pointX, pointY] = point;
  return pointX >= boxX && pointX <= boxX + boxWidth && pointY >= boxY && pointY <= boxY + boxHeight;
};

/** The canvas component: one 160 x 144 GBC frame buffer, scaled by CSS. */
const PikachusBeach = (): Readonly<ReactElement> => {
  const canvasRef: Readonly<RefObject<HTMLCanvasElement | null>> = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas: Readonly<HTMLCanvasElement> | null = canvasRef.current;
    if (canvas === null) {
      return;
    }
    const context: Readonly<CanvasRenderingContext2D> | null = canvas.getContext('2d');
    if (context === null) {
      return;
    }

    const audio = createBeachAudio();
    const session: ShellSession = {
      game: createGame(readHiScore()),
      sprites: null,
      frame: 0,
      last: performance.now(),
      accumulator: 0,
    };

    /** Starts a fresh run with its fanfare. */
    const beginRun = (): void => {
      audio.select();
      setSession(session, 'game', startRun(session.game));
      audio.startMusic();
    };

    /** Leaves the current run and returns to the title screen. */
    const backToTitle = (): void => {
      setSession(session, 'game', quitToTitle(session.game));
    };

    /** Persists a new high score, keeping the rendered state in sync. */
    const recordHighScore = (): void => {
      const { game } = session;
      if (game.finalScore > game.hiScore) {
        writeHiScore(game.finalScore);
        setSession(session, 'game', { ...game, hiScore: game.finalScore });
      }
    };

    /** Answers NO on the title: Pikachu sulks, then the run is offered again. */
    const refuseRun = (): void => {
      audio.select();
      setSession(session, 'game', { ...session.game, phase: 'refused', phaseTime: 0 });
    };

    const handlePress = (action: PressAction, point: readonly [number, number] | null): void => {
      audio.unlock();
      const { game } = session;

      if (action === 'tap' && game.phase === 'title' && point !== null) {
        if (inBox(point, YES_BOX)) {
          beginRun();
        } else if (inBox(point, NO_BOX)) {
          refuseRun();
        }
        return;
      }

      switch (game.phase) {
        case 'title':
          if (action === 'start') {
            beginRun();
          } else if (action === 'refuse') {
            refuseRun();
          }
          break;
        case 'refused':
        case 'gameover':
        case 'victory':
          if (action === 'start' || action === 'tap') {
            audio.select();
            backToTitle();
          }
          break;
        case 'playing':
          if (action === 'select') {
            audio.select();
            audio.stopMusic();
            backToTitle();
          }
          break;
      }
    };

    const input = createInput(canvas, { onPress: handlePress });

    /** Turns simulation events into sounds; victory also banks the score. */
    const drainEvents = (events: readonly GameEvent[]): void => {
      events.forEach((event): void => {
        switch (event.type) {
          case 'flip':
            audio.flip();
            break;
          case 'land':
            audio.land(event.points);
            break;
          case 'wipeout':
            audio.wipeout();
            break;
          case 'gameover':
            audio.stopMusic();
            audio.gameOver();
            break;
          case 'victory':
            audio.stopMusic();
            audio.victory();
            recordHighScore();
            break;
          case 'select':
            audio.select();
            break;
        }
      });
    };

    /** Loads sprites in the background; the renderer falls back until then. */
    const loadSpritesIntoSession = async (): Promise<void> => {
      const sheet = await loadSprites();
      setSession(session, 'sprites', sheet);
    };

    void loadSpritesIntoSession();

    /** One animation frame: catch up the fixed timestep, then draw. */
    const loop = (now: number): void => {
      const elapsed = Math.min(MAX_CATCHUP_SECONDS, (now - session.last) / MS_PER_SECOND);
      setSession(session, 'last', now);
      setSession(session, 'accumulator', session.accumulator + elapsed);

      while (session.accumulator >= FIXED_DT) {
        const result = step(session.game, input.bindings, FIXED_DT);
        drainEvents(result.events);
        setSession(session, 'game', result.state);
        setSession(session, 'accumulator', session.accumulator - FIXED_DT);
      }

      renderGame(context, session.game, session.sprites);
      setSession(session, 'frame', window.requestAnimationFrame(loop));
    };

    setSession(session, 'frame', window.requestAnimationFrame(loop));

    return () => {
      window.cancelAnimationFrame(session.frame);
      input.dispose();
      audio.dispose();
    };
  }, []);

  return (
    <canvas
      aria-label="Pikachu's Beach"
      height={SCREEN_HEIGHT}
      ref={canvasRef}
      role="application"
      width={SCREEN_WIDTH}
    />
  );
};

export { PikachusBeach };
