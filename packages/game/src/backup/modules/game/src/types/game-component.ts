import { type GameAction } from './game-action.js';
import { type Selector } from './selector.js';

type GameComponent<T, A extends GameAction> = (
  // ESLint is wrong here; `this: void` is a valid first argument.
  // eslint-disable-next-line @typescript-eslint/no-invalid-void-type -- `this: void` is a valid first argument; the rule misreads it.
  this: void,
  props: GameComponentProps<T, A>,
) => void;

interface GameComponentProps<T, Action extends GameAction> {
  readonly listen: <A extends Action>(action: A['type'], listener: (value: T, action: A) => T) => void;
  readonly onTick: (dt: number, value: T) => T;
  readonly random: () => number;
  readonly register: <U>(component: GameComponent<U, Action>, selector: Selector<T, U>) => void;
  readonly tag: (tag: string) => void;
  readonly value: T;
}

export { type GameComponent, type GameComponentProps };
