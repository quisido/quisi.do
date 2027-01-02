import { Game, type GameOptions } from '../../game/src/index.js';
import { type BrowserGameAction } from './types/browser-game-action.js';

interface BrowserGameOptions<State> extends GameOptions<State, BrowserGameAction> {
  readonly canvas: HTMLCanvasElement;
}

class BrowserGame<State> extends Game<State, BrowserGameAction> {
  readonly #canvasRenderingContext2D: Readonly<CanvasRenderingContext2D>;

  public constructor({ canvas, ...options }: BrowserGameOptions<State>) {
    const context: Readonly<CanvasRenderingContext2D> | null = canvas.getContext('2d');
    if (context === null) {
      throw new Error('Expected a canvas context.');
    }

    super(options);
    this.#canvasRenderingContext2D = context;
    this.#draw();
  }

  #draw(): void {
    window.requestAnimationFrame((): void => {
      this.#canvasRenderingContext2D.clearRect(
        0,
        0,
        this.#canvasRenderingContext2D.canvas.width,
        this.#canvasRenderingContext2D.canvas.height,
      );
      this.#draw();
    });

    // const drawable = this.getEntities(isDrawable);
    // loop over each drawable entity
    // draw it if it has changed
  }
}

export { BrowserGame, type BrowserGameOptions };
