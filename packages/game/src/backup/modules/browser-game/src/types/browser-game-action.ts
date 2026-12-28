import { type GameAction } from '../../../game/src/index.js';

type BrowserGameAction =
  | GameAction<'axes', readonly number[]>
  | GameAction<'button', ButtonPayload>
  | GameAction<'keydown', KeyboardEvent>
  | GameAction<'keypress', KeyboardEvent>
  | GameAction<'keyup', KeyboardEvent>
  | GameAction<'tap', TapPayload>;

interface ButtonPayload {
  readonly button: 'A' | 'B' | 'X' | 'Y' | 'L' | 'R' | 'Start' | 'Select';
  readonly pressed: boolean;
  readonly touched: boolean;
  readonly value: number;
}

interface TapPayload {
  readonly x: number;
  readonly y: number;
}

export { type BrowserGameAction, type ButtonPayload, type TapPayload };
