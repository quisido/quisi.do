import { type GameComponent } from '../../../game/src/index.js';
import { type BrowserGameAction } from './browser-game-action.js';

interface BrowserGameComponent<State> extends GameComponent<State, BrowserGameAction> {
  readonly draw: (
    value: State,
  ) =>
    | Readonly<HTMLCanvasElement>
    | Readonly<HTMLImageElement>
    | Readonly<HTMLVideoElement>
    | Readonly<ImageBitmap>
    | Readonly<OffscreenCanvas>
    | Readonly<SVGImageElement>
    | Readonly<VideoFrame>;
}

export { type BrowserGameComponent };
