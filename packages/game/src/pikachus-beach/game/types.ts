/**
 * Types shared by the simulation, the renderer, and the React shell.
 *
 * Every structure is readonly: the simulation never mutates a state, it
 * returns a new one (see `state.ts`).
 */

/** Which screen the game is showing. */
type Phase = 'title' | 'refused' | 'playing' | 'gameover' | 'victory';

/** A completed flip records the direction it was spun in. */
type FlipDirection = 'left' | 'right';

/** The state of the two flip inputs. */
interface InputState {
  readonly left: boolean;
  readonly right: boolean;
}

/** A rolling wave crest sweeping across the sea plane. */
interface Wave {
  /** Crest position in screen pixels. */
  readonly x: number;

  /** Crest position on the previous tick, used for crossing detection. */
  readonly previousX: number;

  /** Foam band width in pixels. */
  readonly width: number;

  /** Wave size index: 0 small, 1 medium, 2 large. */
  readonly size: number;

  /** Crest height in pixels; drives the lift and the launch it grants. */
  readonly height: number;

  /** Screen space speed in pixels per second; negative rolls left, toward Pikachu. */
  readonly speed: number;

  /** Per column foam jitter so crests do not look like rectangles. */
  readonly jitter: readonly number[];
}

/** Drifting background cloud. */
interface Cloud {
  readonly x: number;
  readonly y: number;
  readonly variant: 0 | 1;
}

/** Floating score text. */
interface Popup {
  readonly text: string;
  readonly x: number;
  readonly y: number;
  readonly ttl: number;
}

/** Water spray droplet. */
interface Particle {
  readonly x: number;
  readonly y: number;
  readonly vx: number;
  readonly vy: number;
  readonly ttl: number;
}

/** Pikachu's ride state. */
interface PikachuState {
  /** Height above the surf lane in pixels, positive up. */
  readonly hop: number;

  /** Vertical velocity in pixels per second, positive up. */
  readonly velocity: number;

  readonly airborne: boolean;

  /** Screen plane rotation in radians; zero means upright. */
  readonly rotation: number;

  /** Current spin rate in radians per second. */
  readonly spinRate: number;

  /** Direction the current spin accumulation belongs to. */
  readonly spinDirection: FlipDirection | null;

  /** Radians accumulated toward the next flip in the current direction. */
  readonly spinAccumulation: number;

  /** Flips completed since launch. */
  readonly flips: readonly FlipDirection[];

  /** Seconds remaining submerged after a wipeout; zero when surfing. */
  readonly wipeout: number;
}

/** Everything the simulation owns; the renderer reads a snapshot of it. */
interface GameState {
  readonly phase: Phase;

  /** Remaining endurance; also the run timer. */
  readonly hp: number;

  /** Radness earned from flips and safe landings. */
  readonly radness: number;

  /** World units travelled toward the shore. */
  readonly distance: number;

  /** Current scroll speed in world units per second. */
  readonly scrollSpeed: number;

  /** Seconds elapsed in the current phase, for blinking and animations. */
  readonly phaseTime: number;

  readonly pikachu: PikachuState;

  readonly waves: readonly Wave[];

  readonly clouds: readonly Cloud[];

  readonly popups: readonly Popup[];

  readonly particles: readonly Particle[];

  /** Seconds until the next wave spawns. */
  readonly spawnTimer: number;

  /** Scrolling offset of the water speckle texture. */
  readonly speckleOffset: number;

  /** Final score shown on the victory screen. */
  readonly finalScore: number;

  /** High score persisted between sessions. */
  readonly hiScore: number;

  /** Whether the player has cleared a run (unlocks quitting). */
  readonly cleared: boolean;
}

/** A simulated tick: the next state plus the sounds the shell should play. */
interface StepResult {
  readonly state: GameState;
  readonly events: readonly GameEvent[];
}

/** Events the simulation emits so the shell can play sounds. */
type GameEvent =
  | Readonly<{ type: 'flip' }>
  | Readonly<{ type: 'land'; points: number }>
  | Readonly<{ type: 'wipeout' }>
  | Readonly<{ type: 'gameover' }>
  | Readonly<{ type: 'victory' }>
  | Readonly<{ type: 'select' }>;

export {
  type Cloud,
  type FlipDirection,
  type GameEvent,
  type GameState,
  type InputState,
  type Particle,
  type Phase,
  type PikachuState,
  type Popup,
  type StepResult,
  type Wave,
};
