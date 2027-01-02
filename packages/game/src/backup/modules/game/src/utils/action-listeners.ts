import { type GameAction } from '../types/game-action.js';

type ActionListenersRecord<Action extends GameAction> = {
  readonly [A in Action as A['type']]?: ReadonlySet<(action: A) => void> | undefined;
};

const EMPTY_SET: ReadonlySet<never> = new Set();

class ActionListeners<Action extends GameAction> {
  readonly #record: ActionListenersRecord<Action> = {};

  public add<A extends Action>(type: A['type'], listener: (action: A) => void): void {
    // @ts-expect-error TypeScript cannot correlate the generic key with the record's per-variant value type.
    const listeners: ReadonlySet<(action: A) => void> | undefined = Reflect.get(this.#record, type);
    if (listeners === undefined) {
      Reflect.set(this.#record, type, new Set([listener]));
    } else {
      Reflect.set(this.#record, type, new Set([...listeners, listener]));
    }
  }

  public get<A extends Action>(type: A['type']): ReadonlySet<(action: A) => void> {
    // @ts-expect-error TypeScript cannot correlate the generic key with the record's per-variant value type.
    const listeners: ReadonlySet<(action: A) => void> | undefined = Reflect.get(this.#record, type);
    return listeners ?? EMPTY_SET;
  }

  public remove<A extends Action>(type: A['type'], listener: (action: A) => void): void {
    // @ts-expect-error TypeScript cannot correlate the generic key with the record's per-variant value type.
    const listeners: ReadonlySet<(action: A) => void> | undefined = Reflect.get(this.#record, type);
    if (listeners !== undefined) {
      Reflect.set(this.#record, type, new Set([...listeners].filter((each) => each !== listener)));
    }
  }
}

export { ActionListeners };
