import type { FunctionComponent } from 'react';
import { createElement } from 'react';
import type { Export, Reducer, Stringifiable, StringifiableRecord } from '../quisido-store/index.js';
import { QuisidoStore } from '../quisido-store/index.js';
import { BrowserReconciler } from './browser-reconciler.js';

interface Options<State extends Stringifiable, Actions> {
  readonly canvas: Readonly<HTMLCanvasElement>;
  readonly Game: FunctionComponent<State>;
  readonly initialState: State;
  readonly reducer: Reducer<State, Actions>;
}

/**
 * The game's mutable state: the store unsubscribe handle changes as the game
 * starts and stops, so it lives in one session record.
 */
interface Session {
  readonly unsubscribe: null | VoidFunction;
}

/**
 * Every write to the session funnels through `Reflect.set`, invoking the very
 * same property setter a plain assignment would.
 */
const setSession = (session: Readonly<Session>, key: keyof Session, value: unknown): void => {
  Reflect.set(session, key, value);
};

class BrowserGame<State extends StringifiableRecord, Action> {
  readonly #canvas: Readonly<HTMLCanvasElement>;

  // eslint-disable-next-line functional/prefer-immutable-types -- `Readonly<FunctionComponent<State>>` strips the call signature JSX rendering requires.
  readonly #Game: FunctionComponent<State>;

  readonly #reconciler = new BrowserReconciler();

  readonly #session: Readonly<Session>;

  readonly #store: QuisidoStore<State, Action>;

  public constructor({ canvas, Game, initialState, reducer }: Options<State, Action>) {
    this.#canvas = canvas;
    this.#Game = Game;

    // Replace this class with a QuisidoStore from Redux.
    this.#store = new QuisidoStore({ initialState, reducer, seed: 1, timestamp: Date.now() });
    this.#session = { unsubscribe: null };

    this.start();
  }

  public dispatch(action: Action): void {
    this.#store.dispatch(action);
  }

  public start(): void {
    if (this.#session.unsubscribe !== null) {
      return;
    }

    setSession(this.#session, 'unsubscribe', this.#store.onChange(this.#render));
    this.#render(this.#store.state);
  }

  public stop(): void {
    this.#session.unsubscribe?.();
    setSession(this.#session, 'unsubscribe', null);
  }

  public toJSON(): Export<State> {
    return this.#store.toJSON();
  }

  readonly #render = (state: State): void => {
    // eslint-disable-next-line functional/prefer-immutable-types -- Inferred from the `FunctionComponent` field, whose call signature cannot survive a `Readonly` wrapper.
    const Game = this.#Game;
    const onError = (error: Readonly<Error>): void => {
      window.console.error(error);
    };

    this.#reconciler.render(createElement(Game, state), this.#canvas, onError);
  };
}

export { BrowserGame, type Options };
