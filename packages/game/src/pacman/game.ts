/**
 * The `Game` class is the clock and simulation runner, responsible for driving the loop, managing history/snapshot for
 * rollback, and executing the simulation core (the reducer, the game itself).
 */

interface Action<T extends string, P> {
  readonly payload: P;
  readonly type: T;
}

type Reducer<T, A extends Action<string, unknown>> = (state: T, action: A) => T;

export type { Action, Reducer };

export class Game<State, Actions extends Action<string, unknown>> {
  readonly #game: Reducer<State, Actions>;

  readonly #state: State;

  public constructor(game: Reducer<State, Actions>, initialState: State) {
    this.#game = game;
    this.#state = initialState;
  }

  public get game(): Reducer<State, Actions> {
    return this.#game;
  }

  public get state(): State {
    return this.#state;
  }
}
