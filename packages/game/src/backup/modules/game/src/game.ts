import { type GameAction } from './types/game-action.js';
import { type GameComponent } from './types/game-component.js';
import { type GameEntity } from './types/game-entity.js';
import { type Selector } from './types/selector.js';
import { ActionListeners } from './utils/action-listeners.js';

const DEFAULT_MAX_LAG = 500;

/**
 * The one funnel for registry writes; `Reflect.set` runs the very same setter
 * a push would.
 */
const appendEntity = <U, Action extends GameAction>(
  entities: ReadonlyArray<GameEntity<unknown, Action>>,
  entity: GameEntity<U, Action>,
): void => {
  Reflect.set(entities, entities.length, entity);
};

/**
 * The one funnel for entity value writes; `Reflect.set` runs the very same
 * setter an assignment would.
 */
const setEntityValue = <T, A extends GameAction>(entity: GameEntity<T, A>, value: T): void => {
  Reflect.set(entity, 'value', value);
};

interface GameOptions<GameState, Action extends GameAction> {
  readonly initialState: GameState;
  readonly lastTick?: number | undefined;

  /**
   * the maximum delay (in milliseconds) before an action is dropped entirely,
   * a.k.a. de-synchronization limit, rollback buffer window, command history
   * timeout
   * @see https://en.wikipedia.org/wiki/Netcode
   */
  readonly maxLag?: number | undefined;
  readonly now?: (() => number) | undefined;
  readonly random?: (() => number) | undefined;
  readonly world: GameComponent<GameState, Action>;
}

class Game<GameState, Action extends GameAction> {
  readonly #entities: ReadonlyArray<GameEntity<unknown, Action>> = [];
  // eslint-disable-next-line functional/prefer-immutable-types -- The tick timestamp must advance as the simulation runs.
  #lastTick: number;
  readonly #listeners = new ActionListeners<Action>();
  readonly #maxLag: number;
  // eslint-disable-next-line functional/prefer-immutable-types -- The id counter must advance as entities register.
  #nextEntityId: number = 1;
  readonly #now: () => number;
  readonly #random: () => number;
  readonly #world: GameEntity<GameState, Action>;

  public constructor({
    initialState,
    lastTick,
    maxLag = DEFAULT_MAX_LAG,
    // eslint-disable-next-line no-restricted-properties -- The injectable clock defaults to the wall clock.
    now = Date.now.bind(Date),
    // eslint-disable-next-line no-restricted-properties -- The injectable RNG defaults to the platform RNG.
    random = Math.random.bind(Math),
    world,
  }: GameOptions<GameState, Action>) {
    this.#lastTick = lastTick ?? now();
    this.#now = now;
    this.#random = random;
    this.#maxLag = maxLag;
    this.#world = { component: world, id: 0, subentities: new Set(), timeReducers: new Set(), value: initialState };

    world({
      listen: <A extends Action>(type: A['type'], listener: (value: GameState, action: A) => GameState): void => {
        this.listen(type, (action: A): void => {
          setEntityValue(this.#world, listener(this.#world.value, action));
        });
      },
      onTick: (_dt: number, value: GameState): GameState => {
        return value;
      },
      random: this.#random,
      register: <U>(component: GameComponent<U, Action>, selector: Selector<GameState, U>): void => {
        const entity: GameEntity<U, Action> = {
          component,
          id: this.#createEntityId(),
          subentities: new Set(),
          timeReducers: new Set(),
          value: selector(this.#world.value),
        };
        appendEntity(this.#entities, entity);
      },
      tag: (_tag: string): void => {
        // Do nothing.
      },
      value: initialState,
    });
  }

  #createEntityId(): number {
    // eslint-disable-next-line functional/immutable-data -- The id counter must advance with each registration.
    this.#nextEntityId += 1;
    return this.#nextEntityId;
  }

  public dispatch(action: Action): readonly Action[] {
    const now: number = this.#now();
    if (now - action.timestamp > this.#maxLag) {
      return [];
    }

    // Roll the state time forward before acting on it.
    this.tick();

    const { type } = action;
    for (const listener of this.#listeners.get(type)) {
      listener(action);
    }

    return [];
  }

  public listen<A extends Action>(type: A['type'], listener: (action: A) => void): void {
    this.#listeners.add(type, listener);
  }

  public get state(): GameState {
    return this.#world.value;
  }

  public tick(): void {
    // Instead of the main game handling tick behavior,
    // Loop over each entity that has registered a deterministic, Time-based
    // System, then tick those systems.
    const now: number = this.#now();
    const dt: number = now - this.#lastTick;

    setEntityValue(
      this.#world,
      [...this.#world.timeReducers].reduce(
        (value: GameState, reduce: (value: GameState, dt: number) => GameState): GameState => reduce(value, dt),
        this.#world.value,
      ),
    );

    // eslint-disable-next-line functional/immutable-data -- Advancing the tick timestamp is the purpose of tick().
    this.#lastTick = now;
  }
}

export { Game, type GameOptions };
