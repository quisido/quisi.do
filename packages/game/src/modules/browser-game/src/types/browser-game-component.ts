import { type GameComponent } from '../../../game/src/index.js';
import { type BrowserGameAction } from './browser-game-action.js';

// eslint-disable-next-line import-x/no-unused-modules
export interface BrowserGameComponent<State> extends GameComponent<State, BrowserGameAction> {
  readonly draw: (
    value: State,
  ) =>
    | HTMLCanvasElement
    | HTMLImageElement
    | HTMLVideoElement
    | ImageBitmap
    | OffscreenCanvas
    | SVGImageElement
    | VideoFrame;
}
