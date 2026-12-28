import { describe, expect, it } from 'vitest';
import { Game } from './game.js';
import { pacman } from './pacman.js';

describe(Game, (): void => {
  it('initializes the game state', (): void => {
    const testGame = new Game(pacman, { facing: 'up' as const, x: 0, y: 0 });

    expect(testGame.state).toBeDefined();
  });
});
