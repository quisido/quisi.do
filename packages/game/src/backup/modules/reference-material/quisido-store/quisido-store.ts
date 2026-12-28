import { type Reducer } from './reducer.js';

interface Export<State> {
  readonly seed: number;
  readonly state: State;
  readonly timestamp: number;
}

interface Options<State, Action> {
  readonly initialState: State;
  readonly reducer: Reducer<State, Action>;
  readonly seed: number;
  readonly timestamp: number;
}

/**
 * The store's state: the current state value and the change listeners mutate
 * as the store runs, so they live in one session record.
 */
interface Session<State> {
  readonly changeListeners: ReadonlySet<(state: State) => void>;
  readonly state: State;
}

/**
 * Every write to the session funnels through `Reflect.set`, invoking the very
 * same property setter a plain assignment would.
 */
const setSession = <State>(session: Readonly<Session<State>>, key: keyof Session<State>, value: unknown): void => {
  Reflect.set(session, key, value);
};

class QuisidoStore<State, Action> {
  readonly #reducer: Reducer<State, Action>;
  readonly #seed: number;
  readonly #session: Readonly<Session<State>>;
  readonly #timestamp: number;

  public constructor({ initialState, reducer, seed, timestamp }: Options<State, Action>) {
    this.#reducer = reducer;
    this.#seed = seed;
    this.#timestamp = timestamp;
    this.#session = { changeListeners: new Set(), state: initialState };
  }

  public dispatch(action: Action): void {
    const state: State = this.#reducer(this.#session.state, action);
    setSession(this.#session, 'state', state);
    for (const listener of this.#session.changeListeners) {
      listener(state);
    }
  }

  public onChange(listener: (state: State) => void): () => void {
    setSession(this.#session, 'changeListeners', new Set([...this.#session.changeListeners, listener]));

    return (): void => {
      setSession(
        this.#session,
        'changeListeners',
        new Set([...this.#session.changeListeners].filter((each) => each !== listener)),
      );
    };
  }

  public get state(): State {
    return this.#session.state;
  }

  public toJSON(): Export<State> {
    return { seed: this.#seed, state: this.#session.state, timestamp: this.#timestamp };
  }
}

export { type Export, type Options, QuisidoStore };
