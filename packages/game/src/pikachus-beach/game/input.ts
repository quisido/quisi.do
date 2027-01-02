/**
 * Keyboard and touch input.
 *
 * Holding left/right (arrows or A/D) spins Pikachu while airborne. Menus use
 * discrete presses: on the title, up/W (or Enter/Space/Z) answers YES and
 * down/S answers NO. Touching or clicking the left or right half of the canvas
 * also holds the matching spin direction, which makes the clone playable on a
 * phone.
 *
 * Held keys and live pointers genuinely change over time, so they live in one
 * session record and every write funnels through the `Reflect` helpers below
 * — the same pattern the audio engine uses.
 */

/** Which horizontal direction a held key or pointer spins. */
type Direction = 'left' | 'right';

/** The menu-level actions discrete presses can trigger. */
type PressAction = 'start' | 'select' | 'tap' | 'refuse';

/** Live held state, read by the simulation every tick. */
interface InputBindings {
  readonly left: boolean;
  readonly right: boolean;
}

/** Callbacks for discrete presses, with the canvas point when there is one. */
interface InputHandlers {
  readonly onPress: (action: PressAction, point: readonly [number, number] | null) => void;
}

/** The controller handed to the shell. */
interface InputController {
  readonly bindings: InputBindings;
  readonly dispose: () => void;
}

/**
 * The engine's state: `keys` and `pointers` accumulate held input, and
 * `bindings` is the merged snapshot the simulation reads.
 */
interface InputSession {
  readonly bindings: InputBindings;
  readonly keys: InputBindings;
  readonly pointers: Record<number, Direction>;
}

const KEY_TO_DIRECTION: Readonly<Record<string, Direction>> = {
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
};

const KEY_TO_PRESS: Readonly<Record<string, PressAction>> = {
  Enter: 'start',
  Space: 'start',
  KeyZ: 'start',
  ArrowUp: 'start',
  KeyW: 'start',
  ArrowDown: 'refuse',
  KeyS: 'refuse',
  Escape: 'select',
  Backspace: 'select',
};

/** The canvas is split down the middle for touch steering. */
const MIDPOINT_DIVISOR: number = 2;

/** The one funnel for held-state writes; `Reflect.set` runs the plain setter. */
const setHeld = (target: Readonly<InputBindings>, direction: keyof InputBindings, held: boolean): void => {
  Reflect.set(target, direction, held);
};

/** Records a live pointer's spin direction. */
const setPointer = (pointers: Readonly<Record<number, Direction>>, id: number, direction: Direction): void => {
  Reflect.set(pointers, id, direction);
};

/** Forgets a pointer that lifted or was cancelled. */
const removePointer = (pointers: Readonly<Record<number, Direction>>, id: number): void => {
  Reflect.deleteProperty(pointers, id);
};

/** Attaches keyboard and pointer listeners; call `dispose` to detach them. */
const createInput = (canvas: Readonly<HTMLCanvasElement>, handlers: Readonly<InputHandlers>): InputController => {
  const session: Readonly<InputSession> = {
    bindings: { left: false, right: false },
    keys: { left: false, right: false },
    pointers: {},
  };

  /** Merges keyboard and pointer state into the snapshot the simulation reads. */
  const refresh = (): void => {
    const directions: readonly Direction[] = Object.values(session.pointers);

    setHeld(session.bindings, 'left', session.keys.left || directions.includes('left'));
    setHeld(session.bindings, 'right', session.keys.right || directions.includes('right'));
  };

  const onKeyDown = (event: Readonly<KeyboardEvent>): void => {
    const direction = KEY_TO_DIRECTION[event.code];

    if (direction !== undefined) {
      event.preventDefault();
      setHeld(session.keys, direction, true);
      refresh();
      return;
    }

    const press = KEY_TO_PRESS[event.code];
    if (press !== undefined && !event.repeat) {
      event.preventDefault();
      handlers.onPress(press, null);
    }
  };

  const onKeyUp = (event: Readonly<KeyboardEvent>): void => {
    const direction = KEY_TO_DIRECTION[event.code];

    if (direction !== undefined) {
      setHeld(session.keys, direction, false);
      refresh();
    }
  };

  const toCanvasPoint = (event: Readonly<PointerEvent>): readonly [number, number] => {
    const rect: Readonly<DOMRect> = canvas.getBoundingClientRect();

    return [
      ((event.clientX - rect.left) / rect.width) * canvas.width,
      ((event.clientY - rect.top) / rect.height) * canvas.height,
    ];
  };

  const onPointerDown = (event: Readonly<PointerEvent>): void => {
    event.preventDefault();

    const point = toCanvasPoint(event);
    const [pointX] = point;

    setPointer(session.pointers, event.pointerId, pointX < canvas.width / MIDPOINT_DIVISOR ? 'left' : 'right');
    refresh();
    handlers.onPress('tap', point);
  };

  const onPointerUp = (event: Readonly<PointerEvent>): void => {
    removePointer(session.pointers, event.pointerId);
    refresh();
  };

  const onContextMenu = (event: Readonly<Event>): void => {
    event.preventDefault();
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('contextmenu', onContextMenu);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  return {
    bindings: session.bindings,
    dispose: (): void => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      // Listeners are gone, so only the snapshot the simulation reads needs resetting.
      setHeld(session.bindings, 'left', false);
      setHeld(session.bindings, 'right', false);
    },
  };
};

export { createInput, type InputBindings, type InputController, type InputHandlers, type PressAction };
