/**
 * The game reducer is the "simulation core", responsible for pure game rules, state transitions, and initial state. It
 * runs identically on client and server.
 */

import type { Action, Reducer } from './game.js';

type Direction = 'up' | 'down' | 'left' | 'right';

type PacmanAction = Action<'go', Direction> | Action<'pause', undefined>;

interface PacmanState {
  readonly facing: Direction;
  readonly x: number;
  readonly y: number;
}

export type { PacmanAction, PacmanState };

export const pacman: Reducer<PacmanState, PacmanAction> = (state: PacmanState, action: PacmanAction): PacmanState => {
  switch (action.type) {
    case 'go':
      return { ...state, facing: action.payload };
    case 'pause':
      return state;
  }
};
