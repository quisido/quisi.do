import { GameClient } from './game-client.js';
import type { PacmanAction, PacmanState } from './pacman.js';
import { pacman } from './pacman.js';

export const game: GameClient<PacmanState, PacmanAction> = new GameClient<PacmanState, PacmanAction>(pacman, {
  facing: 'up' as const,
  x: 0,
  y: 0,
});

// TODO: InputManager converts browser DOM events (keyboard, mouse, touch, gamepad events) into game actions

// TODO: Renderer: draws the current state to the <canvas>, decoupled from simulation logic
// receives state (plus optional inerpolation alpha) + CanvasRenderingContext2D / WebGL
