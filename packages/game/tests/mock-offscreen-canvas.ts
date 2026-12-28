import { assert } from 'vitest';

const mockConvertToBlob = (): Promise<Blob> => Promise.resolve(new Blob());
const mockTransferToImageBitmap = (): ImageBitmap => new ImageBitmap();

class MockOffscreenCanvas extends EventTarget implements OffscreenCanvas {
  readonly #canvas: Readonly<HTMLCanvasElement>;
  public readonly convertToBlob: () => Promise<Blob> = mockConvertToBlob;
  public readonly transferToImageBitmap: () => ImageBitmap = mockTransferToImageBitmap;

  public constructor(width: number, height: number) {
    super();
    const canvas: Readonly<HTMLCanvasElement> = window.document.createElement('canvas');
    Reflect.set(canvas, 'height', height);
    Reflect.set(canvas, 'width', width);
    this.#canvas = canvas;
  }

  public getContext(contextId: '2d'): Readonly<OffscreenCanvasRenderingContext2D>;
  public getContext(contextId: Exclude<OffscreenRenderingContextId, '2d'>): null;
  public getContext(contextId: OffscreenRenderingContextId): Readonly<OffscreenCanvasRenderingContext2D> | null {
    if (contextId !== '2d') {
      return null;
    }

    const context: Readonly<CanvasRenderingContext2D> | null = this.#canvas.getContext('2d');
    assert(context !== null);
    return Object.assign(context, { canvas: this });
  }

  public get height(): number {
    return this.#canvas.height;
  }

  public set height(value: number) {
    Reflect.set(this.#canvas, 'height', value);
  }

  public oncontextlost(ev: Readonly<Event>): void {
    this.#canvas.oncontextlost?.(ev);
  }

  public oncontextrestored(ev: Readonly<Event>): void {
    this.#canvas.oncontextrestored?.(ev);
  }

  public get width(): number {
    return this.#canvas.width;
  }

  public set width(value: number) {
    Reflect.set(this.#canvas, 'width', value);
  }
}

export { MockOffscreenCanvas };
