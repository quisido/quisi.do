/**
 * The game client runs on the player's local device. It transports actions to the server and listens for de-syncs or
 * remote player actions.
 */

import type { Action } from './game.js';
import { Game } from './game.js';

export class GameClient<State, Actions extends Action<string, unknown>> extends Game<State, Actions> {}
